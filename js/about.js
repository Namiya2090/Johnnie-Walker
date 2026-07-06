import { slideH, slideV } from './function.js';

$(function() {
    // 정보 이미지 슬라이드

    // 변수 선언
    const $iImageList = $('#iImageList');                                               // 슬라이드 이미지 목록
    const $previImage = $('#iImageSlide > ul:first-child > li:first-child > button');   // 이전 버튼
    const $nextiImage = $('#iImageSlide > ul:first-child > li:last-child > button');    // 다음 버튼
    const iImageListDuration = 500;                                                     // 슬라이드 이미지 목록 애니메이션 시간

    // 이전 버튼 클릭 시 이전 이미지를 보여줌
    $previImage.on('click', () => {
        // 슬라이드 이미지 목록이 애니메이션 중이라면 함수를 종료
        if($iImageList.is(':animated')) return;
        slideV($iImageList, 'prev', '-660px', iImageListDuration);
    });

    // 다음 버튼 클릭 시 이전 이미지를 보여줌
    $nextiImage.on('click', () => {
        // 슬라이드 이미지 목록이 애니메이션 중이라면 함수를 종료
        if($iImageList.is(':animated')) return;
        slideV($iImageList, 'next', '-660px', iImageListDuration);
    });

    // ------------------------------
    
    // 툴팁

    // 변수 선언
    const $share = $('#iContentContainer > div > button');  // 공유 버튼
    const $tooltip = $('#iContentContainer > div > div');   // 툴팁

    // 공유 버튼 클릭 시 툴팁 페이드 토글
    $share.on('click', () => {
        // 만약 툴팁이 애니메이션 중이라면 함수를 종료
        if($tooltip.is(':animated')) return;
        $tooltip.fadeToggle(500);
    });

    // ------------------------------

    // 배너 텍스트

    // 변수 선언
    const $banner = $('#banner');                       // 배너
    const $firstBannerText = $('#firstBannerText');     // 첫 번째 배너 텍스트
    const $secondBannerText = $('#secondBannerText');   // 두 번째 배너 텍스트
    const firstOriginText = $firstBannerText.text();    // 첫 번째 배너 텍스트 저장
    const secondOriginText = $secondBannerText.text();  // 두 번째 배너 텍스트 저장

    // 타자 효과를 나타내기 전 글자 비우기
    $firstBannerText.text('');
    $secondBannerText.text('');

    // IntersectionObserver(특정 요소가 보이면 알려줌) 생성
    const bannerObserver = new IntersectionObserver((entries, observer) => {
        // 감시 중인 요소들 중 상태가 바뀐 요소들을 하나씩 확인
        entries.forEach((entry) => {
            // 감시 중인 요소가 화면에 들어왔다면
            if (entry.isIntersecting) {
                // 타이핑 옵션 설정
                const firstOptions = {
                    strings: [firstOriginText],     // 타자를 칠 내용
                    typeSpeed: 50,                  // 타이핑 속도
                    startDelay: 0,                  // 시작 대기 시간
                    loop: false,                    // 반복 여부
                    showCursor: false,              // 커서 표시 여부
                    onComplete: function(self) {
                        // 타이핑 옵션 설정
                        const secondOptions = {
                            strings: [secondOriginText],    // 타자를 칠 내용
                            typeSpeed: 50,                  // 타이핑 속도
                            startDelay: 0,                  // 시작 대기 시간
                            loop: false,                    // 반복 여부
                            showCursor: false,              // 커서 표시 여부
                        };

                        // 타자기 실행
                        const firstTyped = new Typed('#secondBannerText', secondOptions);
                    }
                };
                // 타자기 실행
                const firstTyped = new Typed('#firstBannerText', firstOptions);
                
                // 애니메이션이 한 번만 실행되도록 감시 중지
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 }); // 요소가 50% 보일때 실행

    // 요소에 옵저버 연결
    $banner.each(function() { bannerObserver.observe(this); });

    // ------------------------------

    // 위스키 경험

    // 변수 선언
    const $backgroundList = $('#experienceBGList');                                     // 뒷 배경 목록
    const $explanationList = $('#experienceContentList');                               // 설명 목록
    const $prevExperience = $('#experience > div:last-child > button:first-child');     // 이전 버튼
    const $nextExperience = $('#experience > div:last-child > button:last-child');      // 다음 버튼
    const experienceDuration = 500;                                                     // 위스키 경험 슬라이드 애니메이션 시간

    // 이전 버튼 클릭 시
    $prevExperience.on('click', () => {
        // 뒷 배경, 설명 목록이 애니메이션 중이면 함수를 종료
        if($backgroundList.is(':animated') || $explanationList.is(':animated')) return;
        slideH($backgroundList, 'prev', '-50%', experienceDuration);
        slideH($explanationList, 'prev', '-100%', experienceDuration);
    });

    // 다음 버튼 클릭 시
    $nextExperience.on('click', () => {
        // 뒷 배경, 설명 목록이 애니메이션 중이면 함수를 종료
        if($backgroundList.is(':animated') || $explanationList.is(':animated')) return;
        slideH($backgroundList, 'next', '-50%', experienceDuration);
        slideH($explanationList, 'next', '-100%', experienceDuration);
    });

    // ------------------------------

    $.getJSON('js/Sub.json', function(data) {
        // 데이터를 정리해둘 myData 변수 생성
        // reduce 함수로 json의 데이터를 하나로 통합
        const myData = data.reduce((container, item) => {
            // container에 item.key에 해당하는 이름표를 붙이고 item.source의 내용을 넣는다
            container[item.key] = item.source;
            // container를 반환해 다음 순서로 넘어간다
            return container;
        }, {}); // {}는 빈 객체에서 시작

        // Object.keys(myData) = myData 변수에서 container 이름표 목록을 반환
        Object.keys(myData).forEach(keyName => {
            // 반환된 이름표가
            switch(keyName) {
                // whiskey 이라면
                case 'whiskey':
                    // 위스키 목록
                    const $whiskeyList = $('#whiskeyList');

                    // 위스키 목록 항목 생성
                    const whiskey = myData[keyName].map(item => {
                        return `<li>
                                    <a href="${item.href}">
                                        <div class="deadCenter"><img src="${item.overlayAddress}" alt="${item.alt}"></div>
                                        <img src="${item.imageAddress}" alt="${item.alt}">
                                    </a>
                                    <a href="${item.href}">${item.name}</a>
                                    <a href="${item.href}">더 알아보기</a>
                                </li>`
                    }).join('');

                    // 위스키 목록의 내부 HTML을 whiskey로 설정
                    $whiskeyList.html(whiskey);
                    break;
                // 일치하는 이름표가 없으면
                default:
                    console.log('처리할 데이터가 없습니다');
            }
        });

        // ------------------------------

        // 다른 위스키 슬라이드

        // 변수 선언
        const $whiskeyList = $('#whiskeyList');                         // 위스키 슬라이드 목록
        const $prevWhiskey = $('#whiskey > div > button:first-child');  // 이전 버튼
        const $nextWhiskey = $('#whiskey > div > button:last-child');   // 다음 버튼
        const whiskeyDuration = 300;                                    // 슬라이드 시간

        // 이전 버튼 클릭 시 이전 위스키 슬라이드 항목을 보여줌
        $prevWhiskey.on('click', function() {
            // 위스키 슬라이드 목록이 애니메이션 중이라면 함수를 종료
            if($whiskeyList.is(':animated')) return;
            slideH($whiskeyList, 'prev', '-294px', whiskeyDuration);
        });

        // 다음 버튼 클릭 시 다음 위스키 슬라이드 항목을 보여줌
        $nextWhiskey.on('click', function() {
            // 위스키 슬라이드 목록이 애니메이션 중이라면 함수를 종료
            if($whiskeyList.is(':animated')) return;
            slideH($whiskeyList, 'next', '-294px', whiskeyDuration);
        });
    });
});