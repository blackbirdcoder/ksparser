const figlet = require('figlet');

class Intro {
    static start(title) {
        figlet(title, function (err, data) {
            if (err) {
                console.error(err);
                return;
            }
            console.log(data);
            console.log('Parsing start...');
        });
    }
}

module.exports = { Intro };
