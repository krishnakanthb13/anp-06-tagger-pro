/** Default cap on matrix dimensions to prevent runaway O(n^2) memory on large workspaces. */
export const DEFAULT_MAX_TAGS = 200;

/**
 * Builds a symmetric tag co-occurrence matrix from a list of notes using O(1) index lookups.
 * The diagonal holds the number of notes containing each tag; off-diagonal cells hold the
 * number of notes containing both tags. When the unique tag count exceeds `maxTags`, the
 * most frequently used tags are kept and `truncated` is set to true.
 * @param {Array<{ tags?: string[] }>} notes - Notes containing tag arrays.
 * @param {number} [maxTags=DEFAULT_MAX_TAGS] - Maximum number of tag dimensions to retain.
 * @returns {{ variables: string[], matrix: number[][], truncated: boolean }} Sorted unique tags, count matrix, and truncation flag.
 */
export function buildCorrelationMatrix(notes, maxTags = DEFAULT_MAX_TAGS) {
    const safeNotes = Array.isArray(notes) ? notes : [];
    const allTags = safeNotes.map(note => (Array.isArray(note?.tags) ? note.tags : []));

    const frequency = new Map();
    for (const combo of allTags) {
        for (const tag of new Set(combo)) {
            frequency.set(tag, (frequency.get(tag) ?? 0) + 1);
        }
    }

    const limit = Number.isFinite(maxTags) && maxTags > 0 ? maxTags : Infinity;
    let variables = Array.from(frequency.keys()).sort();
    let truncated = false;

    if (variables.length > limit) {
        variables = Array.from(frequency.entries())
            .sort((a, b) => (b[1] - a[1]) || a[0].localeCompare(b[0]))
            .slice(0, limit)
            .map(([tag]) => tag)
            .sort();
        truncated = true;
    }

    const tagIndexMap = new Map(variables.map((tag, index) => [tag, index]));
    const matrix = Array.from({ length: variables.length }, () => Array(variables.length).fill(0));

    for (const combo of allTags) {
        const unique = Array.from(new Set(combo));
        for (const tag of unique) {
            const index = tagIndexMap.get(tag);
            if (index !== undefined) {
                matrix[index][index] += 1;
            }
        }
        for (let i = 0; i < unique.length; i++) {
            const rowIndex = tagIndexMap.get(unique[i]);
            if (rowIndex === undefined) {
                continue;
            }
            for (let j = i + 1; j < unique.length; j++) {
                const colIndex = tagIndexMap.get(unique[j]);
                if (colIndex === undefined) {
                    continue;
                }
                matrix[rowIndex][colIndex] += 1;
                matrix[colIndex][rowIndex] += 1;
            }
        }
    }

    return { variables, matrix, truncated };
}

/**
 * Generates a text report listing non-zero tag co-occurrence counts per tag.
 * @param {string[]} variables - Sorted tag names.
 * @param {number[][]} matrix - Co-occurrence matrix.
 * @returns {string} Formatted text report.
 */
export function generateTextReport(variables, matrix) {
    if (!Array.isArray(variables) || !Array.isArray(matrix)) {
        return "";
    }

    const sections = [];

    variables.forEach((tag, i) => {
        const row = matrix[i] ?? [];
        const matches = [];
        row.forEach((count, j) => {
            if (count > 0) {
                matches.push(`${variables[j]}: ${count}`);
            }
        });

        if (matches.length > 0) {
            sections.push(`- Tag: ${tag}\nMatch:\n${matches.join("\n")}`);
        }
    });

    return sections.length > 0 ? `${sections.join("\n\n")}\n\n` : "";
}

/**
 * Generates a descending trend report of non-self tag pair match counts.
 * @param {string[]} variables - Sorted tag names.
 * @param {number[][]} matrix - Co-occurrence matrix.
 * @returns {string} Formatted trend report.
 */
export function generateTrendReport(variables, matrix) {
    if (!Array.isArray(variables) || !Array.isArray(matrix)) {
        return "Trend of highest match counts:\n\n";
    }

    const trends = [];

    for (let i = 0; i < variables.length; i++) {
        const row = matrix[i] ?? [];
        for (let j = i + 1; j < variables.length; j++) {
            if (row[j] > 0) {
                trends.push({
                    pair: [variables[i], variables[j]],
                    count: row[j]
                });
            }
        }
    }

    trends.sort((a, b) => b.count - a.count);

    const lines = trends.map((trend, index) => `- ${index + 1} - ${trend.pair.join(", ")}: ${trend.count}`);
    return `Trend of highest match counts:\n\n${lines.length > 0 ? `${lines.join("\n")}\n` : ""}`;
}

/**
 * Builds the timestamped export filename for a correlation report.
 * @param {string} label - Descriptive format label.
 * @param {{ YYYYMMDD: string, HHMMSS: string }} timestamp - Formatted date/time parts.
 * @param {string} extension - File extension without leading dot.
 * @returns {string} Formatted download filename.
 */
const buildExportFileName = (label, { YYYYMMDD, HHMMSS }, extension) =>
    `Correlation count matrix (${label}) ${YYYYMMDD}-${HHMMSS}.${extension}`;

/**
 * Formats a tag header/row cell for CSV with formula-injection prefix and RFC-4180 quoting.
 * @param {string} tag - Tag name to format.
 * @returns {string} Escaped CSV cell value.
 */
const formatCsvTagCell = (tag) => {
    const prefixed = `'${String(tag ?? "")}`;
    if (/[",\r\n]/.test(prefixed)) {
        return `"${prefixed.replace(/"/g, '""')}"`;
    }
    return prefixed;
};

const EXPORT_FORMATTERS = {
    csv: {
        label: "Tags CSV Table",
        extension: "csv",
        mimeType: "text/csv",
        buildContent: (variables, matrix) => {
            const header = ["Tags", ...variables.map(formatCsvTagCell)].join(",");
            const rows = matrix.map((row, i) => [formatCsvTagCell(variables[i]), ...row].join(","));
            return [header, ...rows].join("\n");
        }
    },
    json: {
        label: "Tags JSON",
        extension: "json",
        mimeType: "application/json",
        buildContent: (variables, matrix) => JSON.stringify({ variables, matrix }, null, 2)
    },
    txt: {
        label: "Tags Matrix",
        extension: "txt",
        mimeType: "text/plain",
        buildContent: (variables, matrix) => {
            const rows = matrix.map((row, i) => `${variables[i]} -> ${row.join(" ")}`);
            return ["Matrix Representation:", ...rows].join("\n");
        }
    },
    report: {
        label: "Tag Match Report",
        extension: "txt",
        mimeType: "text/plain",
        buildContent: (variables, matrix) => generateTextReport(variables, matrix)
    },
    trend: {
        label: "Tag Match Trend",
        extension: "txt",
        mimeType: "text/plain",
        buildContent: (variables, matrix) => generateTrendReport(variables, matrix)
    }
};

/**
 * Formats the correlation matrix into the requested export payload and file metadata.
 * @param {string} downloadType - Selected export format ("csv", "json", "txt", "report", "trend").
 * @param {string[]} variables - Sorted tag names.
 * @param {number[][]} matrix - Co-occurrence matrix.
 * @param {{ YYYYMMDD: string, HHMMSS: string }} timestamp - Formatted timestamp strings.
 * @returns {{ content: string, fileName: string, mimeType: string }|null} Export payload or null for unknown format.
 */
export function formatCorrelationExport(downloadType, variables, matrix, timestamp) {
    const formatter = EXPORT_FORMATTERS[downloadType];
    if (!formatter) {
        return null;
    }

    return {
        content: formatter.buildContent(variables ?? [], matrix ?? []),
        fileName: buildExportFileName(formatter.label, timestamp, formatter.extension),
        mimeType: formatter.mimeType
    };
}
