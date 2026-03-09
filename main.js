// 1. 기명 함수 (Function Declaration) - 호이스팅 발생
function namedFunc(a, b) {
    return a + b;
}

// 2. 익명 함수 (Function Expression) - 변수에 할당, 호이스팅 안됨
const anonymousFunc = function(a, b) {
    return a + b;
};

// 3. 화살표 함수 (Arrow Function) - ES6+, 간결한 문법, 고유의 this가 없음
const arrowFunc = (a, b) => a + b;

// 4. 즉시 실행 함수 (IIFE) - 정의와 동시에 실행, 초기화 로직에 주로 사용
(function() {
    console.log("보안을 위해 외부 노출을 막는 독립된 공간입니다.");
})();

function outer(outerValue) {
    const secret = "I'm hidden";

    // 내부 함수 (Inner Function)
    function inner() {
        // 외부 함수의 변수에 접근 가능 (클로저의 기초)
        console.log(`외부 값: ${outerValue}, 내부 비밀: ${secret}`);
    }

    inner();
}

outer("Hello Scope!");

const globalVar = "Global";

function level1() {
    const l1Var = "Level 1";

    function level2() {
        const l2Var = "Level 2";
        
        // 탐색 과정: l2Var(현재) -> l1Var(부모) -> globalVar(전역)
        console.log(l2Var);   // Level 2 (내꺼)
        console.log(l1Var);   // Level 1 (부모꺼)
        console.log(globalVar); // Global (전역꺼)
    }
    level2();
}
level1();

// 함수를 인자로 받는 함수 (콜백 패턴)
function process(callback) {
    const data = "Processed Data";
    callback(data);
}

process((msg) => console.log(msg));

// 함수를 반환하는 함수 (커링 또는 클로저 패턴)
function multiply(x) {
    return function(y) {
        return x * y;
    };
}

const double = multiply(2);
console.log(double(5)); // 10