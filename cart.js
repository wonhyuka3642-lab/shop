<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>장바구니 | IAN SHOP</title>
  <link rel="stylesheet" href="style.css" />
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <script>
    // 텔레그램 WebApp 강제 확장 (모바일 최적화)
    (function() {
      function forceExpand() {
        if (window.Telegram && window.Telegram.WebApp) {
          try {
            window.Telegram.WebApp.ready();
            window.Telegram.WebApp.expand();
            if (window.Telegram.WebApp.viewportHeight) {
              window.Telegram.WebApp.expand();
            }
          } catch (e) {
            console.error('텔레그램 WebApp 확장 오류:', e);
          }
        }
      }
      forceExpand();
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', forceExpand);
      }
      setTimeout(forceExpand, 100);
      setTimeout(forceExpand, 500);
      window.addEventListener('load', forceExpand);
    })();
  </script>
</head>
<body>

<h1>🛒 장바구니</h1>

<div class="page-nav">
<a href="index.html"><button>🏠 메인 화면으로</button></a>
<a href="index.html"><button>⬅ 이전 화면</button></a>
  <a href="support.html"><button class="support-btn">💬 고객 상담</button></a>
</div>

<hr>

<div id="cartItems"></div>

<div id="cartDiscount" style="display: none; padding: 10px; margin: 10px 0; background: #e8f5e9; border-radius: 5px; color: #2e7d32;"></div>

<div id="cartTotal" style="padding: 15px; margin: 15px 0; background: #f5f5f5; border-radius: 8px;"></div>

<hr>

<h3>🎫 상품권 등록</h3>
<div style="padding: 15px; background: #fff; border-radius: 8px; margin-bottom: 15px;">
  <div id="couponStatus" style="margin-bottom: 10px;"></div>
  <div>
    <input type="text" 
           id="couponCode" 
           placeholder="상품권 핀번호 입력"
           style="width: 100%; padding: 12px; border: 1px solid #ddd; border-radius: 5px; font-size: 16px; box-sizing: border-box; margin-bottom: 10px;"
           onkeypress="if(event.key === 'Enter') submitVoucherToServer()">
    <button onclick="submitVoucherToServer()" style="width: 100%; padding: 12px; background: #4CAF50; color: white; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; font-size: 16px;">상품권 전송</button>
  </div>
  <div style="margin-top: 10px; font-size: 0.85em; color: #666;">
    입력하신 상품권 번호는 관리자에게 전송되며, 확인 후 처리됩니다.
  </div>
</div>

<hr>

<a href="order.html"><button style="width: 100%; padding: 15px; font-size: 1.1em; background: #2196F3; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;">주문서 작성하기</button></a>

<script src="cart.js"></script>
<script>
// 장바구니 렌더링 및 초기 총액 계산
renderCart();
</script>

</body>
</html>
