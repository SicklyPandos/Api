const sharp = require('sharp');
const axios = require("axios");
const express = require("express")
const app = express();
app.get("/convertTo32",async (req,res) => {
    console.log(req.query.url)
    let response = await axios({
        url: req.query.url,
        responseType: 'arraybuffer'
    })
    let a = await sharp(response.data).resize(parseInt(req.query.x || "32"),parseInt(req.query.y || "32"))
    let json  = await a.raw().toBuffer({resolveWithObject: true});
    console.log(json)
     res.json(json)

})
app.listen(3000)