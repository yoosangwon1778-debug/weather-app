export const getOutfit = (temp) => {
    if(temp>=28) return '🏊 물놀이, 실내 카페'
    if(temp>=23) return '🚴 자전거, 한강 피크닉'
    if(temp>=17) return '🧺 소풍, 공원 산책'
    if(temp>=12) return '🥾 등산, 가벼운 조깅'
    if(temp>=5) return '🚶 동네 산책, 전시회 구경'
    return '☕ 따뜻한 실내 활동 추천'
}
