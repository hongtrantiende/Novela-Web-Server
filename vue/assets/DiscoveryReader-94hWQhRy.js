import BookChapter from "./BookChapter-C95ivZ8f.js";
import { d as defineComponent, x as createVNode } from "./vendor-BCnaHJBO.js";
import "./index-BXNDThpy.js";
import "./discovery-6xBu_wlg.js";
import "./loading-7civxPp4.js";
const DiscoveryReader = defineComponent({
  __name: "DiscoveryReader",
  props: { id: {} },
  setup(props) {
    return () => {
      let start = 0;
      try {
        const query = (window.location.hash.split("?")[1] || "");
        const raw = new URLSearchParams(query).get("chapter");
        const parsed = parseInt(raw || "0", 10);
        if (Number.isFinite(parsed) && parsed > 0) start = parsed;
      } catch (err) {
        start = 0;
      }
      return createVNode(BookChapter, {
        key: props.id,
        "discovery-id": props.id,
        "start-chapter": start
      });
    };
  }
});
export { DiscoveryReader as default };
