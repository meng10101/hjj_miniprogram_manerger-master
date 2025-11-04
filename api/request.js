import {
	http
} from '@/common/http.js';
import JSEncrypt from '@/libs/jsencrypt/bin/jsencrypt.js';
const RSA = require('@/utils/wx_rsa.js')

// 统一请求
export function reqyestHttp(methidUrl, params) {
	let content = params
	console.log("参数类型", typeof params)
	if(typeof params == Object || typeof params == "object"){
		content = JSON.stringify(params)
	}
	let data = {
		method: methidUrl,
		content: content,
		app_id: "9392437c571cc3b048cd5e983a107454",
		timestamp: new Date().getTime(),
		nonce: "xcx"
	}
	return http('/openapi/gateway', sortQuery(data), 'POST')
}

function sortQuery(data){
	let aa = {}
	Object.keys(data).sort().forEach(function(key){
		aa[key] = data[key]
	})
	
	let str = ""
	for(let i in aa){
		str = str.concat(i).concat("=").concat(aa[i]).concat("&")
	}
	str = str.substring(0, str.length - 1)
	
	let rsaEnpt = new JSEncrypt()
	var privateKeys=`-----BEGIN PRIVATE KEY-----
	MIIEvwIBADANBgkqhkiG9w0BAQEFAASCBKkwggSlAgEAAoIBAQDPBiNcvcmCRhmd
	l7Rh/aobHqvNIRjE898x1VnY5w+B3/nhNaRyeUgexWz8V3cbiqBLEVN8cPS72Kko
	y1Yhci2dO7XOw45+KUnOCgkWAiHGgrsd5FPUvSoIvkVWbLRLoFVzOM4A1gRptsV9
	PpR+0sT+L7Z3dNFFQdKOcO03Py3awfx2nIQ4Km+xV/WdSPwrctIGFNzEOw1pZxXC
	2YEhGqrZe+8u1y/S9lzZ2iQ/tG1vTopWcYVR+TPvjd2GoFegNflUXbMRjagBVn25
	aEAVtXZxO1Gnw0gp+wNX4xpiNVHf4e7rGASaZflpkfrzcxNi/d+kWx6zRPNuuc6g
	5TZqqzqZAgMBAAECggEBAL8WX1WfKHzCz6oS+UDprzXRHar9vastnvqUf5Yh0MKE
	RlWF+gBfyh39BRf2c85MKqCfoXvfl0Y8OgeZiCrfBRN4pdvvzXrOCX3Q7YoO9bYR
	vT1eH7Lh2Aax+bZIKDMWD0mHST6kTPZ26dstBEv7qDEnQTkJ7pAKrZskyRCRlHWx
	p6CqacG5p9o547HHOfZQKT4MxVrk/10S7Ae5WmaPiCO0MUBdQGgu5GushBbmOujO
	1fy0rS6de70zV1Qc9Qs6+nvn2pPq9qxOHEBA1czoSvkZ4cScBcWq1eUQl6Ex8dIy
	eAwjLIsiW8KSpBRYe91ULk+SymFg9kAMNo6jMmkvzbECgYEA6FkJDSAXFUABqhS+
	ddYmJ1DOY/2esiGPhdd97K6qdr9XWLV80uRmMnJvTOpp/5p9vrYNgJ2HNxbK1zNT
	giW1p4GKmb+y88iOM0clfZ9YRKdqloRurL6/I5Cyg3OvYPPKMNj4TSb3zDO/9ZmX
	kBlVtSflLkcCfqRrhzA6srsyUPMCgYEA5BkqiT14wuwF2IKNn6aYUb4runC+IpBE
	RKnxUJERzWdvIlAOKt7BZ/5b7b+FKToNwfrGMSS7v9POS+JfiMcQ2/5Rvh0Iaki1
	S58MG5jaqg4MRWTrGkTjxDhO4zN7CzGUk293p2kTPq0EJmYCYNlKIhug8c9s/1uA
	pTVX6z+aiUMCgYEA5n10qi2cWHs/a27apeDDxpq1s6Gj7Ue3relgxQtclSIpTxny
	8u6apw64dM/SSTsD5M2KxXz/5tlYbXVAMUqhUsMCMJVnu8jHr/yzJ1SMZsbByQEl
	HX639FsVi6uWXhJaEG0cnMS8azknA0fTf6JyUJx8EJVm1yTaeqiQgj+LoZsCgYBT
	+tQHXWOV2JI6aa685fhUuECfTx0h2p3X7f3T3OWCC6AGMRVWQVdR83tjKE1dpWsl
	TTAlLdIWSWQ92iW0VR5m8NaluUi84PIm2nL5wihXzf5EmmhY7p4xQ04AJpcZwvJh
	6ftS3sPgIpFRleMwRzAdKLDz9pu51LWjneU1zuAVwwKBgQDY9UlAb2sfmAJkPNhS
	R2uYtGeBzdZMmFbs1GpqXbVTO4AX7/cF+BYTCcSKffF6HienjsKGh2gYonffrCCn
	Zi8vgUQjZi3OvR1HZL5ds5qxBSe/Tq1EpJCZUjzmFi9mhSVsiL623q8ntf0yi8wN
	1v7yIE28xbkv1ObiqiCP8/x94Q==
	-----END PRIVATE KEY-----`;
	rsaEnpt.setPrivateKey(privateKeys)
	let sign = rsaEnpt.encrypt(str)
	console.log("原串", JSON.stringify(data))
	console.log("排序串", str)
	console.log("加密串", sign)
	
	var sign_rsa = new RSA.RSAKey();
	sign_rsa = RSA.KEYUTIL.getKey(privateKeys);
	var hashAlg = 'sha1';
	var signs = sign_rsa.signString(str, hashAlg);
	signs = RSA.hex2b64(signs); // hex 转 b64
	console.log("加密串", signs)
	
	data.sign = signs
	return data
}