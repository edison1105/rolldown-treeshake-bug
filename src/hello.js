export function hello() {
  console.log('Hello Rolldown!');

  // expected to be removed in production build
  const say = ()=>{
    bar();
  }

  __DEV__ && say()
  __DEV__ && foo();
}

export function bar(){
  console.log('This is a bar function');
}

export function foo(){
  console.log('This is a foo function');
}