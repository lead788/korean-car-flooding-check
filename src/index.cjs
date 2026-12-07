'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	checkCarFlooding: { path: "/rest/get_car_flooding", method: "POST" },
	checkCarScrap: { path: "/rest/get_car_scrap", method: "POST" },
};

/** 침수차 여부 조회 */
function checkCarFlooding(input, options) {
	return request(OPS.checkCarFlooding, input, options);
}

/** 폐차·사고 처리 여부 조회 */
function checkCarScrap(input, options) {
	return request(OPS.checkCarScrap, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		checkCarFlooding: bind(checkCarFlooding),
		checkCarScrap: bind(checkCarScrap),
	};
}

module.exports = checkCarFlooding;
module.exports.default = checkCarFlooding;
Object.assign(module.exports, { checkCarFlooding, checkCarScrap, createClient, ApickError });
