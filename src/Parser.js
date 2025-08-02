const cheerio = require('cheerio');

class Parser {
    static parse(dataset, searchId, pattern) {
        const $ = cheerio.load(dataset);
        const scriptTags = $('script').toArray();
        for (const tagContent of scriptTags) {
            for (const children of tagContent.children) {
                let str = children.data;
                if (str.indexOf(searchId) !== -1) {
                    const targetData = str.match(pattern)[1];
                    const start = targetData.indexOf('[');
                    const end = targetData.indexOf(']');
                    const text = targetData.slice(start, end + 1);
                    return text;
                }
            }
        }
        return null;
    }
}

module.exports = {Parser};