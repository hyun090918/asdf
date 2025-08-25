/* script.js */

// 게임에 필요한 변수 초기화
let currentMoney = 0;             // 현재 돈
let incomePerSecond = 0;          // 초당 수입
let clickIncome = 100;          // 터치 당 수입

// 대선 출마 비용 (첫 번째 도전 비용)
let electionCost = 500000;

// 부동산 목록 정보 (이름, 기본 가격, 현재 가격, 초당 수익 증가량)
const realEstateItems = [
  { name: "원룸", basePrice: 10000, currentPrice: 10000, incomeIncrease: 100 },
  { name: "아파트", basePrice: 50000, currentPrice: 50000, incomeIncrease: 500 },
  { name: "상가 건물", basePrice: 200000, currentPrice: 200000, incomeIncrease: 2000 },
  { name: "고층 빌딩", basePrice: 1000000, currentPrice: 1000000, incomeIncrease: 10000 }
];

// HTML 요소 선택
const currentMoneyEl = document.getElementById("current-money");
const incomePerSecondEl = document.getElementById("income-per-second");
const clickButton = document.getElementById("click-button");
const buyButtons = document.querySelectorAll(".buy-button");
const electionButton = document.getElementById("election-button");
const resultPopup = document.getElementById("result-popup");
const resultMessage = document.getElementById("result-message");
const closePopup = document.getElementById("close-popup");

// 현재 상태(돈 및 초당 수입) UI 갱신 함수
function updateStatus() {
  currentMoneyEl.textContent = currentMoney.toLocaleString();
  incomePerSecondEl.textContent = incomePerSecond.toLocaleString();
  
  // 대선 출마 버튼 활성화 여부 결정
  if (currentMoney >= electionCost) {
    electionButton.disabled = false;
  } else {
    electionButton.disabled = true;
  }
}

// 터치 클릭 시 돈을 증가시키는 함수
clickButton.addEventListener("click", () => {
  currentMoney += clickIncome;
  updateStatus();
});

// 1초마다 자동으로 초당 수입만큼 돈을 증가시키는 함수
setInterval(() => {
  currentMoney += incomePerSecond;
  updateStatus();
}, 1000);

// 상점 구매 버튼 이벤트 설정
buyButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    // 구매할 아이템의 인덱스 확인
    const shopItem = e.target.parentElement;
    const index = parseInt(shopItem.getAttribute("data-index"));
    const item = realEstateItems[index];
    
    // 현재 돈이 아이템 가격 이상이면 구매 진행
    if (currentMoney >= item.currentPrice) {
      clickIncome += Math.floor(item.incomeIncrease * 1); 
      currentMoney -= item.currentPrice;            // 아이템 가격 만큼 차감
      incomePerSecond += item.incomeIncrease;         // 초당 수입 증가
      
      // 가격 인상 기능: 구매 후 현재 가격의 1.15배로 상승 (소수점 올림)
      item.currentPrice = Math.ceil(item.currentPrice * 1.15);
      // 상점 UI의 가격 표시 업데이트
      shopItem.querySelector(".item-price").textContent = item.currentPrice;
      updateStatus();
    } else {
      alert("돈이 부족합니다!");
    }
  });
});

// 대선 출마 버튼 이벤트: 클릭 시 당선 또는 낙선 결정
electionButton.addEventListener("click", () => {
  // Math.random()을 사용하여 50% 확률로 당선 여부 결정
  if (Math.random() < 0.5) {
    // 당선: 성공 메시지 표시
    resultMessage.textContent = "대한민국의 대통령이 되셨습니다!";
    // 게임 종료를 위해 모든 인터랙션 비활성화
    clickButton.disabled = true;
    buyButtons.forEach(btn => btn.disabled = true);
    electionButton.disabled = true;
  } else {
    // 낙선: 실패 메시지를 표시하고, 현재 돈을 초기화
    resultMessage.textContent = "낙선하셨습니다. 다시 도전하세요!";
    currentMoney = 0;
    updateStatus();
  }
  // 결과 팝업을 보여줌
  resultPopup.classList.remove("hidden");
});

// 결과 팝업의 닫기 버튼 이벤트: 팝업 숨김 처리
closePopup.addEventListener("click", () => {
  resultPopup.classList.add("hidden");
});
