// 가로 방향 슬라이드 기능(목록, 방향, 이동거리, 시간)
export function slideH(list, direction, distance, time) {
    // 이전 방향일때
    if(direction === 'prev') {
        // 이전 이미지를 보여줌
        list.stop(true, true)
            .css({marginLeft: distance})
            .prepend(list.children().last())
            .animate({marginLeft: 0}, time, 'swing');
    }
    // 다음 방향일때
    else if(direction === 'next') {
        // 다음 이미지를 보여줌
        list.stop(true, true)
            .animate({marginLeft: distance}, time, 'swing', function() {
                $(this).append($(this).children().first()).css('margin-left', '');
            });
    }
}

// 세로 방향 슬라이드 기능
export function slideV(list, direction, distance, time) {
    // 이전 방향일때
    if(direction === 'prev') {
        // 이전 이미지를 보여줌
        list.stop(true, true)
            .css({marginTop: distance})
            .prepend(list.children().last())
            .animate({marginTop: 0}, time, 'swing');
    }
    // 다음 방향일때
    else if(direction === 'next') {
        // 다음 이미지를 보여줌
        list.stop(true, true)
            .animate({marginTop: distance}, time, 'swing', function() {
                $(this).append($(this).children().first()).css('margin-top', '');
            });
    }
}