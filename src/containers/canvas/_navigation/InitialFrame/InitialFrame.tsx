import { CAMERA_ATTRIBUTE } from '../../_lib/camera';
import { FRAMES } from '../../_lib/frames';
import { SWIPE_MEDIA_QUERY } from '../../_lib/swipe';

/** 주소 → 프레임 id. 첫 화면(/)은 맨 위라 넣지 않는다. 끝 슬래시는 getFrameByPath처럼 뗀다 */
const FRAME_BY_PATH = Object.fromEntries(
  FRAMES.filter((frame) => frame.id !== 'hero').map((frame) => [
    frame.path,
    frame.id,
  ]),
);

/**
 * 주소로 직접 들어왔을 때 해당 프레임이 보이는 위치에서 시작하게 한다.
 * 루트 레이아웃 body에서 페이지 뒤에 렌더하므로 HTML을 읽다 이 스크립트에 닿을 때 프레임 요소가 이미 있고,
 * 첫 페인트 전에 실행된다 (ThemeScript와 같은 방식). 프레임 주소가 아니거나 첫 화면이면 아무것도 하지 않는다.
 * 캔버스 안(page)에 두면 글 페이지에서 뒤로 가기로 캔버스가 클라이언트에서 새로 그려질 때
 * React가 <script>를 실행하지 않고 경고를 내므로, 다시 그려지지 않는 루트 레이아웃에 두고 주소로 프레임을 고른다.
 * - 세로 페이지: 프레임으로 바로 스크롤한다. globals.css의 smooth가 걸리지 않도록 behavior: 'instant'
 * - 스와이프 모드: stage가 이미 스크롤 영역이라 프레임이 화면 가운데에 오게 바로 스크롤한다
 * - 카메라 모드: 아직 문서 높이가 없어 스크롤할 수 없으므로, 카메라 첫 위치만 <html>의 변수로 정한다
 *   (React가 그리는 요소의 속성을 바꾸지 않아 하이드레이션과 부딪히지 않는다). 이후 CameraController가 이어받는다
 */
const INITIAL_FRAME_SCRIPT = `
(function() {
  var path = location.pathname.length > 1 ? location.pathname.replace(/\\/$/, '') : location.pathname;
  var frameId = ${JSON.stringify(FRAME_BY_PATH)}[path];
  if (!frameId) return;
  var frame = document.getElementById(frameId);
  if (!frame) return;
  var html = document.documentElement;
  if (html.hasAttribute(${JSON.stringify(CAMERA_ATTRIBUTE)})) {
    var stage = frame.parentElement && frame.parentElement.parentElement;
    if (!stage) return;
    var x = frame.offsetLeft + frame.offsetWidth / 2 - stage.clientWidth / 2;
    html.style.setProperty('--camera-initial-x', x + 'px');
    html.style.setProperty('--camera-initial-y', frame.offsetTop + 'px');
    return;
  }
  if (matchMedia(${JSON.stringify(SWIPE_MEDIA_QUERY)}).matches) {
    frame.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' });
    return;
  }
  frame.scrollIntoView({ block: 'start', behavior: 'instant' });
})();
`;

export function InitialFrame() {
  return <script dangerouslySetInnerHTML={{ __html: INITIAL_FRAME_SCRIPT }} />;
}
