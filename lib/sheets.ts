export interface DataRecord {
  id: string;
  no: number;
  name: string;
  address: string;
  age: number;
}

const SHEET_URLS = {
  part1: "https://docs.google.com/spreadsheets/d/1C5wlqOvrCQSzxHREyodVAvdr4LCUaOpxfGclaZHTZg4/gviz/tq?tqx=out:json&gid=0",
  part2: "https://docs.google.com/spreadsheets/d/1Ifc1l3LoAzq4AZ-NAZL68zuQHQz_cmzXr8Nh9H8aGh4/gviz/tq?tqx=out:json&gid=0",
};

export async function fetchSheetData(part: "part1" | "part2"): Promise<DataRecord[]> {
  try {
    const url = SHEET_URLS[part];
    const response = await fetch(url);
    const text = await response.text();

    // Extract ONLY the JSON portion from:
    // google.visualization.Query.setResponse({...});
    const jsonText = text.substring(text.indexOf("{"), text.lastIndexOf("}") + 1);
    const data = JSON.parse(jsonText);

    const records: DataRecord[] = [];

    const rows = data.table.rows;

    rows.forEach((row: any, index: number) => {
      const values = row.c;

      records.push({
        id: `${part}-${index}`,
        no: values[0]?.v ?? 0,
        name: values[1]?.v ?? "",
        address: values[2]?.v ?? "",
        age: values[3]?.v ?? 0,
      });
    });

    return records;
  } catch (error) {
    console.error("Error fetching sheet data:", error);
    throw new Error("Failed to fetch data from Google Sheets");
  }
}
