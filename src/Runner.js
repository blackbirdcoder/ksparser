const axios = require('axios');

class Runner {
    static async getData(target) {
        try {
            const response = await axios.get(target);
            return response.data;
        } catch (error) {
            console.error(error);
        }
    }
}

module.exports = {Runner};