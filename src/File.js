const fs = require('fs');

class File {
    static write(fileName, dataJson) {
        fs.writeFile(fileName, dataJson, (err) => {
            if (err) {
                console.error('Error! Not write data!');
            } else {
                console.log('Data file created');
            }
        });
    }
}

module.exports = { File };
