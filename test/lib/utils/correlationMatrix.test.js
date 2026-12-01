import {
    buildCorrelationMatrix,
    formatCorrelationExport,
    generateTextReport,
    generateTrendReport
} from "../../../lib/utils/correlationMatrix.js";

describe("correlationMatrix", () => {
    const sampleNotes = [
        { tags: ["work", "urgent"] },
        { tags: ["work", "ideas"] },
        { tags: ["solo"] }
    ];

    describe("buildCorrelationMatrix — Happy Path & Edge Cases", () => {
        it("builds sorted variables and symmetric co-occurrence matrix", () => {
            const { variables, matrix } = buildCorrelationMatrix(sampleNotes);
            expect(variables).toEqual(["ideas", "solo", "urgent", "work"]);
            // ideas (0) + work (3) = 1; solo (1) self = 1; urgent (2) + work (3) = 1
            expect(matrix).toEqual([
                [0, 0, 0, 1],
                [0, 1, 0, 0],
                [0, 0, 0, 1],
                [1, 0, 1, 0]
            ]);
        });

        it("handles empty or malformed notes arrays gracefully", () => {
            expect(buildCorrelationMatrix([])).toEqual({ variables: [], matrix: [] });
            expect(buildCorrelationMatrix(null)).toEqual({ variables: [], matrix: [] });
            expect(buildCorrelationMatrix([{ tags: null }, {}])).toEqual({
                variables: [],
                matrix: []
            });
        });
    });

    describe("generateTextReport & generateTrendReport — Happy Path & Edge Cases", () => {
        it("generates non-zero match report and descending trend report", () => {
            const variables = ["a", "b", "c"];
            const matrix = [
                [1, 3, 0],
                [3, 0, 1],
                [0, 1, 0]
            ];

            const textReport = generateTextReport(variables, matrix);
            expect(textReport).toContain("- Tag: a\nMatch:\na: 1\nb: 3");
            expect(textReport).toContain("- Tag: c\nMatch:\nb: 1");

            const trendReport = generateTrendReport(variables, matrix);
            expect(trendReport).toBe(
                "Trend of highest match counts:\n\n- 1 - a, b: 3\n- 2 - b, c: 1\n"
            );
        });

        it("handles invalid inputs safely", () => {
            expect(generateTextReport(null, null)).toBe("");
            expect(generateTrendReport(null, null)).toBe("Trend of highest match counts:\n\n");
        });
    });

    describe("formatCorrelationExport — Happy Path, Regression & Error Handling", () => {
        const timestamp = { YYMMDD: "20261201", HHMMSS: "180000" };
        const variables = ["a", "b"];
        const matrix = [
            [0, 2],
            [2, 0]
        ];

        it("formats csv, json, txt, report, and trend exports", () => {
            expect(formatCorrelationExport("csv", variables, matrix, timestamp)).toEqual({
                content: "Tags,'a,'b\n'a,0,2\n'b,2,0",
                fileName: "Correlation count matrix (Tags CSV Table) 20261201-180000.csv",
                mimeType: "text/csv"
            });

            const jsonExport = formatCorrelationExport("json", variables, matrix, timestamp);
            expect(JSON.parse(jsonExport.content)).toEqual({ variables, matrix });
            expect(jsonExport.mimeType).toBe("application/json");

            expect(formatCorrelationExport("txt", variables, matrix, timestamp).content).toBe(
                "Matrix Representation:\na -> 0 2\nb -> 2 0"
            );
            expect(formatCorrelationExport("report", variables, matrix, timestamp).mimeType).toBe(
                "text/plain"
            );
            expect(formatCorrelationExport("trend", variables, matrix, timestamp).mimeType).toBe(
                "text/plain"
            );
        });

        it("quotes CSV cells containing commas, quotes, or newlines while keeping formula guard (Security Regression)", () => {
            const trickyVars = ['a,b', 'c"d', '=SUM(A1)'];
            const trickyMatrix = [
                [1, 0, 0],
                [0, 1, 0],
                [0, 0, 1]
            ];

            const csvExport = formatCorrelationExport("csv", trickyVars, trickyMatrix, timestamp);
            expect(csvExport.content.split("\n")[0]).toBe(
                `Tags,"'a,b","'c""d",'=SUM(A1)`
            );
            expect(csvExport.content.split("\n")[1]).toBe(`"'a,b",1,0,0`);
        });

        it("returns null for unsupported export formats", () => {
            expect(formatCorrelationExport("xml", variables, matrix, timestamp)).toBeNull();
        });
    });
});
