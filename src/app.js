const { Runner } = require('./Runner.js');
const { Parser } = require('./Parser.js');
const { File } = require('./File.js');

const TARGET = 'https://kata-serwis.pl/ru/chyp-tyunyng-stage1-poznan/';
const SEARCHED_IDENTIFIER = 'dataMod';
const REGEXP = /const\s+dataMod\s*=\s*(\[[\s\S]*?\]);/;
const FILE_PATH = 'dataset.json';

(async function main() {
    const dataset = await Runner.getData(TARGET);
    const targetData = await Parser.parse(dataset, SEARCHED_IDENTIFIER, REGEXP);
    File.write(FILE_PATH, targetData);
})();
