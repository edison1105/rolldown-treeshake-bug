//#region src/hello.js
function hello() {
	console.log("Hello Rolldown!");
	const say = () => {
		bar();
	};
}
function bar() {
	console.log("This is a bar function");
}

//#endregion
//#region src/main.js
hello();

//#endregion