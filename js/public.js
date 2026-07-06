$(function() {
    // 헤더

    // 변수 선언
    const $SHeader = $('#SHeader');                         // 검색 헤더
    const $openSearch = $('#DHeader > button:last-child');  // 검색 헤더 열기
    const $closeSearch = $('#SHeader > button');            // 검색 헤더 닫기
    const $searchForm = $('#searchForm');                   // 검색창

    // 검색창의 제출 이벤트 제거
    $searchForm.on('submit', function(event) { event.preventDefault(); });

    // 검색 헤더 열기
    $openSearch.on('click', () => {
        // 만약 검색 헤더가 on 클래스를 가지고 있다면 함수를 종료
        if($SHeader.hasClass('on')) return;
        $SHeader.addClass('on');
    });

    // 검색 헤더 닫기
    $closeSearch.on('click', () => {
        // 만약 검색 헤더가 on 클래스를 가지고 있지 않다면 함수를 종료
        if(!$SHeader.hasClass('on')) return;
        $SHeader.removeClass('on');
    });

    // ------------------------------

    // 사이드 메뉴

    // 변수 선언
    const $overlay = $('#overlay');                                 // 오버레이
    const $sideMenu = $('#navigation');                             // 사이드 메뉴
    const $openSide = $('#DHeader > button:first-child');           // 사이드 메뉴 열기
    const $closeSide = $('#navigation > div:first-child > button'); // 사이드 메뉴 닫기
    const $sideContainer = $('#navigation > div:last-child');       // 사이드 메뉴 목록 컨테이너
    const $sideSub = $('.sideSub');                                 // 사이드 서브 메뉴
    const $expandSub = $('#sideMain > li');                         // 사이드 서브 메뉴 확장 항목
    const $contractSub = $('.sideSub > li:first-child');            // 사이드 서브 메뉴 닫기 항목
    const overlayDuration = 200;                                    // 오버레이 애니메이션 시간

    // 사이드 메뉴 닫기 함수
    function closeSide() {
        // 서브 메뉴가 열려있다면
        if($sideContainer.hasClass('on')) {
            // 서브 메뉴를 닫은 후 사이드 메뉴를 닫고 오버레이를 페이드아웃
            $sideContainer.removeClass('on').one('transitionend', () => {
                $sideMenu.removeClass('on');
                $overlay.fadeOut(overlayDuration);
            });
        }
        // 서브 메뉴가 닫혀 있다면 사이드 메뉴를 닫고 오버레이를 페이드아웃
        else {
            $sideMenu.removeClass('on');
            $overlay.fadeOut(200);
        }
    }

    // 사이드 메뉴 열기
    $openSide.on('click', () => {
        $sideMenu.addClass('on');
        $overlay.fadeIn(overlayDuration);
    });

    // 사이드 메뉴 닫기 클릭 시 closeSide 함수 실행
    $closeSide.on('click', () => { closeSide(); });

    // 오버레이 클릭 시 closeSide 함수 실행
    $overlay.on('click', () => { closeSide(); });

    // 서브 메뉴 열고 닫기
    $expandSub.on('click', function() {
        const index = $(this).index();
        $sideSub.removeClass('on').eq(index).addClass('on');
        $sideContainer.addClass('on');
    });

    $contractSub.on('click', () => { $sideContainer.removeClass('on'); });
});