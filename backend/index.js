const Koa = require('koa');
const fs = require('fs');
const path = require('path')
const app = new Koa();
var Router = require('koa-router');
var router = new Router({ prefix: '/api' });
const axios = require('axios');
const https = require('https');
const FormData = require('form-data');
const moment = require('moment');
const multer = require('koa-multer');
const filedir = 'uploads/'

let url = 'https://172.16.21.206/cgi-bin';
let SESSIONID = '';

const agent = new https.Agent({
    rejectUnauthorized: false
});

let headers = {
    Cookie: 'aeiCookie=aeiConfigCookie;lang=English;page=features;'
};

router.get('/', async (ctx) => {
    ctx.body = `It's works!`;
});

router.post('/login', async (ctx) => {
    try {
        var data = new FormData();
        data.append('action', 'login');
        data.append('username', 'Administrator');
        data.append('password', 'screenbeam');

        let result = await axios({
            method: 'post',
            url: `${url}/ajax.cgi`,
            headers: {
                ...data.getHeaders(),
            },
            data: data,
            httpsAgent: agent
        })
        let cookieString = JSON.stringify(result.headers['set-cookie']);
        const match = cookieString.match(/SESSIONID=([^;]+)/);
        SESSIONID = match ? match[1] : null;

        ctx.cookies.set('SESSIONID', SESSIONID, { HttpOnly: true, Secure: true, SameSite: 'Lax', path: '/' })
        ctx.body = { SESSIONID }
        ctx.status = 200;

        headers.Cookie += `SESSIONID=${SESSIONID}`;
        headers.Referer = 'https://172.16.21.206/cgi-bin/config.cgi'

        setInterval(async () => {
            await heartbeat();
        }, 1000);
    } catch (error) {
        console.log(error)
        ctx.body = error
    }
});

router.post('/file', up(), async ctx => {
    try {
        const { file } = ctx.req;
        let filePath = `${__dirname}/${file.path}`
        let result = '';
        setTimeout(async () => {
            result = await apply(filePath, file.filename);
        }, 5000);

        ctx.body = result;
    } catch (error) {
        ctx.body = error
    }
});

let heartbeat = async () => {
    let result = await axios({
        method: 'get',
        url: `${url}/ajax.cgi?action=get_cfg&_=${moment().valueOf()}`,
        httpsAgent: agent,
        headers: {
            ...headers
        }
    })

    // console.log('-------------heartbeat', result.data)
}

let apply = async (filePath, filename) => {
    try {
        await check();

        var data = new FormData();
        data.append('background_image_ext', 2);
        data.append('background_image', fs.createReadStream(filePath));
        data.append('background_image_file', filename);
        data.append('cfg_session_token', SESSIONID);

        data.append('cfg_cc_chrome_enable_concurrent', 1);
        data.append('hcfg_cc_chrome_enable', 0);
        data.append('cfg_wireless_op_mode', 5);
        data.append('hcfg_wireless_op_mode', 5);
        data.append('cfg_cc_chrome_enable', 0);
        data.append('hcfg_cc_chrome_enable', 0);
        data.append('cfg_set_infracast', 1);
        data.append('hcfg_set_infracast', 1);
        data.append('cfg_set_mac_win7_infracast', 0);
        data.append('cfg_airplay_mirroring', 1);
        data.append('cfg_airplay_multicast_discovery', 1);
        data.append('cfg_airplay_discovery_broadcast', 0);
        data.append('cfg_ios_pushmode', 0);
        data.append('cfg_chromeCast', 1);
        data.append('cfg_miracast_connection', 1);
        data.append('hcfg_miracast_connection', 1);
        data.append('cfg_infracast_discovery_channel', 1);
        data.append('hcfg_infracast_discovery_channel', 1);
        data.append('cfg_ago_switch', 1);
        data.append('hcfg_ago_switch', 1);
        data.append('cfg_channel', 36);
        data.append('hcfg_channel', 36);
        data.append('cfg_transmit_power', 1);
        data.append('hcfg_transmit_power', 1);
        data.append('cfg_force_pin', 1);
        data.append('hcfg_force_pin', 1);
        data.append('cfg_each_connect_pin', 0);
        data.append('hcfg_each_connect_pin', 0);
        data.append('cfg_4digit_pin', 1);
        data.append('cfg_generate_pin', 0);
        data.append('hcfg_generate_pin', 0);

        data.append('hcfg_pin_code', 1234);
        data.append('cfg_pin_display_period', 60);
        data.append('cfg_force_disconn', 0);
        data.append('hcfg_force_disconn', 0);
        data.append('cfg_show_rx_name', 0);
        data.append('cfg_rx_name_placement', 0);
        data.append('cfg_show_netinfo_ontv', 1);
        data.append('cfg_connect_instructions_ontv', 0);
        data.append('cfg_show_connect_to_wifi', 1);
        data.append('cfg_show_help_url', 1);
        data.append('cfg_datatime_onscreen', 1);
        data.append('cfg_localwifi_key_onscreen', 1);
        data.append('cfg_wifi_QR', 0);

        data.append('hcfg_wifi_QR', 0);
        data.append('cfg_wifi_QR_generation', 0);
        data.append('cfg_show_product_logo', 0);
        data.append('cfg_display_off_type', 0);
        data.append('cfg_vga_bypasss_switch', 1);
        data.append('cfg_vga_mode', 0);
        data.append('hcfg_vga_mode', 0);
        data.append('hcfg_default_vga_format', 0);

        data.append('cfg_overscan', 0);
        data.append('cfg_set_cec', 0);
        data.append('hcfg_set_cec', 0);
        data.append('cfg_display_orientation', 0);
        data.append('hcfg_display_orientation', 0);

        data.append('screensaver_image_ext', 0);
        data.append('web_data_ext', 0);
        data.append('hcfg_multiple_videostreams', 1);

        data.append('cfg_usb_access', 2);
        data.append('hcfg_usb_access', 2);
        data.append('cfg_uibc', 0);
        data.append('hcfg_uibc', 0);
        data.append('cfg_uoip', 2);
        data.append('hcfg_uoip', 2);
        data.append('cfg_usb_auto_config', 1);
        data.append('hcfg_usb_auto_config', 1);
        data.append('cfg_reboot_time', 0);
        data.append('cfg_rx_logging', 1);
        data.append('hcfg_rx_logging', 1);
        data.append('cfg_reset_push_button', 1);
        data.append('cfg_usb_ports', 1);
        data.append('save_2', 'Apply');

        let result = await axios({
            method: 'post',
            url: `${url}/config.cgi`,
            headers: {
                ...headers,
                Connection: 'keep-alive',
                "Upgrade-Insecure-Requests": 1,
                Origin: 'https://172.16.21.206',
                "Cache-Control": 'max-age=0',
                Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
                "Accept-Encoding": 'gzip, deflate, br, zstd',
                "Accept-Language": 'zh-CN,zh;q=0.9',
                Priority: 'u=0, i',
                'Sec-Ch-Ua': '"Google Chrome";v="131", "Chromium";v="131", "Not_A Brarnd";v="24"',
                'Sec-Ch-Ua-Mobile': '?0',
                'Sec-Ch-Ua-Platform': '"macOS"',
                'Sec-Fetch-Dest': 'iframe',
                'Sec-Fetch-Mode': 'navigate',
                'Sec-Fetch-Site': 'same-origin',
                'Sec-Fetch-User': '?1',
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
            },
            data: data,
            httpsAgent: agent
        })

        console.log('------------------apply', result)
        return result.data
    } catch (error) {
        console.log(error)
    }
}

let check = async () => {
    let result = await axios({
        method: 'get',
        url: `${url}/ajax.cgi?action=check_connection&_=${moment().valueOf()}`,
        httpsAgent: agent,
        headers: {
            ...headers
        }
    })

    console.log('---------------check', result.data)
}

function up() {
    return async (ctx, next) => {
        try {
            await upload.single('file')(ctx, next);
        } catch (error) {
            ctx.status = 400;
            ctx.body = error.code;
        }
    };
}

const storage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, filedir);
    },
    filename(req, file, cb) {
        const ext = path.extname(file.originalname).toLowerCase();
        if (ext) {
            cb(null, `${file.fieldname}-${moment().unix()}${ext}`);
        }
    }
});

const upload = multer({ storage });

app.use(router.routes());
app.use(router.allowedMethods());
app.listen(9000, function () {
    console.log('server start listen 9000!')
});