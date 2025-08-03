const ExcelJS = require('exceljs');

class Spreadsheet {
    static create(data, fileName) {
        const wb = new ExcelJS.Workbook();
        const st = wb.addWorksheet('Data');
        const preparedData = JSON.parse(data);

        st.columns = Object.keys(preparedData[0]).map((key) => ({
            header: key,
            key,
            width: 25,
        }));

        preparedData.forEach((item) => {
            st.addRow(item);
        });

        wb.xlsx.writeFile(fileName).then(() => {
            console.log(
                `[x] ${fileName} file with data is ready\n[x] Data parsing completed!\n`
            );
        });
    }
}

module.exports = { Spreadsheet };
