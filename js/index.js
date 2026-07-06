import { slideH } from './function.js';

$(function() {
    $.getJSON('js/Home.json', function(data) {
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
                // mainBanner 이라면
                case 'mainBanner':
                    // 배너 이미지 목록
                    const $bannerList = $('#bannerList');

                    // 배너 이미지 생성
                    const bannerImage = myData[keyName].map(item => {
                        return `<li><a href="${item.href}">
                                    <img src="${item.address}" alt="${item.alt}">
                                </a></li>`
                    }).join('');

                    // 배너 이미지 목록의 내부 HTML을 bannerImage로 설정
                    $bannerList.html(bannerImage);
                    break;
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
                // brandStory 이라면
                case 'brandStory':
                    // 브랜드 스토리 목록
                    const $brandStoryList = $('#storyList');

                    // 브랜드 스토리 목록 항목 생성
                    const brandStory = myData[keyName].map(item => {
                        return `<li>
                                    <div>
                                        <div>
                                            <h2>${item.title}</h2>
                                            <p>${item.contents}</p>
                                        </div>

                                        <img src="${item.image}" alt="${item.alt}">
                                    </div>
                                </li>`
                    }).join('');

                    // 브랜드 스토리 목록의 내부 HTML을 brandStory로 설정
                    $brandStoryList.html(brandStory);
                // 일치하는 이름표가 없으면
                default:
                    console.log('처리할 데이터가 없습니다');
            }
        });

        // ------------------------------

        // 배너 슬라이드

        // 변수 선언
        const $bannerList = $('#bannerList');               // 배너 이미지 목록
        const bannerLength = myData['mainBanner'].length;   // 배너 이미지 갯수
        const bannerDuration = 500;                         // 배너 슬라이드 애니메이션 시간
        const $indicator = $('#indicator');                 // 인디케이터 목록
        let indicatorIndex = 0;                             // 인디케이터 인덱스

        // 배너 목록 너비 설정
        $bannerList.css({ width: bannerLength * 100 + '%' });

        // 인디케이터 생성
        for(let i = 0; i < myData['mainBanner'].length; i++) $indicator.append($('<li>'));

        // 첫 번째 인디케이터에 on 클래스 추가
        const $bullet = $indicator.children();  // 인디케이터 불릿
        $bullet.first().addClass('on');

        // 배너 슬라이드 기능
        function bannerSlide() {
            return setInterval(function() {
                slideH($bannerList, 'next', '-100%', bannerDuration);
                indicatorIndex = (indicatorIndex + 1) % bannerLength;
                $bullet.removeClass('on').eq(indicatorIndex).addClass('on');
            }, bannerDuration * 10);
        }

        // 초기 타이머 설정
        let timerId = bannerSlide();

        // 인디케이터 슬라이드 기능
        $bullet.on('click', function() {
            // 배너 이미지가 슬라이드 중이라면 함수를 종료
            if($bannerList.is(':animated')) return;

            // 기존 타이머 해제
            clearInterval(timerId);

            // 클릭한 인디케이터의 인덱스
            const index = $(this).index();

            // 현재 인덱스와 클릭한 인덱스의 거리
            let diff = Math.abs(indicatorIndex - index);

            // 반복문을 사용할 횟수(최단거리)
            const loopCount = diff > (bannerLength / 2) ? bannerLength - diff : diff;

            // 슬라이드 기능의 방향을 나타내는 변수
            let direction;

            // 현재 인덱스의 값이 클릭한 인덱스보다 작으면 순방향, 하지만 역방향이 최단거리라면 역방향
            if(indicatorIndex < index) direction = diff > (bannerLength / 2) ? 'prev' : 'next';
            // 현재 인덱스의 값이 클릭한 인덱스보다 크면 역방향, 하지만 순방향이 최단거리라면 순방향
            else direction = diff > (bannerLength / 2) ? 'next' : 'prev';

            // 반복횟수만큼 슬라이드 기능을 수행
            for(let i = 0; i < loopCount; i++) slideH($bannerList, direction, '-100%', bannerDuration);

            // 인덱스 동기화 및 타이머 설정
            indicatorIndex = index;
            $bullet.removeClass('on').eq(index).addClass('on');
            timerId = bannerSlide();
        });

        // ------------------------------

        // 위스키 컬렉션 슬라이드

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

        // ------------------------------

        // 브랜드 스토리 효과

        // 브랜드 스토리 항목
        const $brandStory = $('#storyList > li');

        // IntersectionObserver(특정 요소가 보이면 알려줌) 생성
        const storyObserver = new IntersectionObserver((entries, observer) => {
            // 감시 중인 요소들 중 상태가 바뀐 요소들을 하나씩 확인
            entries.forEach((entry) => {
                // 감시 중인 요소가 화면에 들어왔다면
                if (entry.isIntersecting) {
                    // 요소에 on 클래스 추가
                    $(entry.target).addClass('on');
                    // 애니메이션이 한 번만 실행되도록 감시 중지
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 }); // 요소가 50% 보일때 실행

        // 요소에 옵저버 연결
        $brandStory.each(function() { storyObserver.observe(this); });
    });
});