const fs = require('fs');
const { resolve } = require('path');

class File {
    static write(fileName, dataJson) {
        fs.writeFileSync(fileName, dataJson);
    }

    static async isExist(fileName) {
        return new Promise((resolve) => {
            fs.access(fileName, fs.constants.R_OK, (err) => {
                if (err) {
                    console.error(`Error! File not found\n${err}`);
                    resolve(false);
                }
                resolve(true);
            });
        });
    }
    static read(fileName) {
        return new Promise((resolve) => {
            fs.readFile(fileName, 'utf8', (err, data) => {
                if (err) {
                    console.error(`Error! I can't read the file\n${err}`);
                    resolve(null);
                }
                resolve(data);
            });
        });
    }
}

module.exports = { File };
