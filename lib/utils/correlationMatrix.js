/**
 * Builds a symmetric tag co-occurrence matrix from a list of notes using O(1) index lookups.
 * @param {Array<{ tags?: string[] }>} notes - Notes containing tag arrays.
 * @returns {{ variables: string[], matrix: number[][] }} Sorted unique tags and count matrix.
 */
export function buildCorrelationMatrix(notes) {
    const safeNotes = Array.isArray(notes) ? notes : [];
    const allTags = safeNotes.map(note => (Array.isArray(note?.tags) ? note.tags : []));
    const variables = Array.from(new Set(allTags.flat())).sort();
    const tagIndexMap = new Map(variables.map((tag, index) => [tag, index]));
    const matrix = Array.from({ length: variables.length }, () => Array(variables.length).fill(0));

    const incrementMatrix = (var1, var2) => {
        const i = tagIndexMap.get(var1);
        const j = tagIndexMap.get(var2);
        if (i === undefined || j === undefined) {
            return;
        }
        if (i === j) {
            matrix[i][i] += 1;
        } else {
            matrix[i][j] += 1;
            matrix[j][i] += 1;
        }
    };

    for (const combo of allTags) {
        if (combo.length === 1) {
            incrementMatrix(combo[0], combo[0]);
        } else {
            for (let i = 0; i < combo.length; i++) {
                for (let j = i + 1; j < combo.length; j++) {
                    incrementMatrix(combo[i], combo[j]);
                }
            }
        }
    }

    return { variables, matrix };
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
 * @param {{ YYMMDD: string, HHMMSS: string }} timestamp - Formatted date/time parts.
 * @param {string} extension - File extension without leading dot.
 * @returns {string} Formatted download filename.
 */
const buildExportFileName = (label, { YYMMDD, HHMMSS }, extension) =>
    `Correlation count matrix (${label}) ${YYMMDD}-${HHMMSS}.${extension}`;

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
 * @param {{ YYMMDD: string, HHMMSS: string }} timestamp - Formatted timestamp strings.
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
