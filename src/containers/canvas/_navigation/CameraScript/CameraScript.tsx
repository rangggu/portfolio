import { CAMERA_ATTRIBUTE, CAMERA_MEDIA_QUERY } from '../../_lib/camera';
import {
  CANVAS_MODE_ATTRIBUTE,
  CANVAS_MODE_STORAGE_KEY,
} from '../../_lib/canvasMode';

/**
 * 카메라 모드를 첫 페인트 전에 <html data-camera>로 정한다 (ThemeScript와 같은 방식).
 * 저장된 캔버스 모드가 자유 모드면 <html data-canvas-mode="free">도 붙인다 (새로고침해도 첫 화면부터 그 모드).
 * 루트 레이아웃 <head>에 두어 서버 HTML로 한 번만 실행된다. 캔버스 안에 두면 글 페이지에서 뒤로 가기로
 * 캔버스가 클라이언트에서 새로 그려질 때 React가 <script>를 실행하지 않고 경고를 낸다.
 * 이후(클라이언트 이동 포함) 속성은 CameraController가 마운트될 때와 매체 조건이 바뀔 때 맞춘다.
 */
const CAMERA_SCRIPT = `
(function() {
  try {
    if (matchMedia(${JSON.stringify(CAMERA_MEDIA_QUERY)}).matches) {
      document.documentElement.setAttribute(${JSON.stringify(CAMERA_ATTRIBUTE)}, '');
    }
    if (localStorage.getItem(${JSON.stringify(CANVAS_MODE_STORAGE_KEY)}) === 'free') {
      document.documentElement.setAttribute(${JSON.stringify(CANVAS_MODE_ATTRIBUTE)}, 'free');
    }
  } catch (e) {}
})();
`;

export function CameraScript() {
  return <script dangerouslySetInnerHTML={{ __html: CAMERA_SCRIPT }} />;
}
