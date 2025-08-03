const { Runner } = require('./Runner.js');
const { Parser } = require('./Parser.js');
const { File } = require('./File.js');
const { Spreadsheet } = require('./Spreadsheet.js');
const { Intro } = require('./Intro.js');

const TARGET = 'https://kata-serwis.pl/ru/chyp-tyunyng-stage1-poznan/';
const SEARCHED_IDENTIFIER = 'dataMod';
const REGEXP = /const\s+dataMod\s*=\s*(\[[\s\S]*?\]);/;
const FILE_PATH = 'dataset.json';
const FILE_PATH_RESULT = 'result.xlsx';
const PARSER_NAME = 'KSParser';

(async function main() {
    Intro.start(PARSER_NAME);
    const dataset = await Runner.getData(TARGET);
    const targetData = Parser.parse(dataset, SEARCHED_IDENTIFIER, REGEXP);
    File.write(FILE_PATH, targetData);
    const isExist = await File.isExist(FILE_PATH);
    if (isExist) {
        const data = await File.read(FILE_PATH);
        Spreadsheet.create(data, FILE_PATH_RESULT);
    }
})();
