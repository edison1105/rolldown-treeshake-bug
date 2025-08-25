const extend = Object.assign;
const isFunction = (val) => typeof val == "function";
function defineComponent(options, extraOptions) {
	return isFunction(options) ? /* @__PURE__ */ (() => extend({}, extraOptions, {
		setup: options,
		name: options.name
	}))() : options;
}
const _sfc_main = defineComponent({});
console.log("Hello");
