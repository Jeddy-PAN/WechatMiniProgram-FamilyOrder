"use strict";
const common_vendor = require("../../../common/vendor.js");
const components_jyfParser_libs_config = require("./config.js");
const block0 = {};
const block1 = {};
const trees = () => Promise.resolve().then(() => QzovQXBwcy9XZWNoYXRQcm9ncmFtcy9Gb29kTWVudS9jb21wb25lbnRzL2p5Zi1wYXJzZXIvbGlicy90cmVlcy52dWU);
global.Parser = {};
const errorImg = components_jyfParser_libs_config.config.errorImg;
const _sfc_main = {
  components: {
    trees
  },
  name: "trees",
  data() {
    return {
      controls: [],
      placeholder: 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="300" height="225"/>',
      errorImg,
      loadVideo: true
    };
  },
  props: {
    nodes: Array,
    lazyLoad: Boolean,
    loading: String
  },
  mounted() {
    var _top = this.$parent;
    while (_top.$options.name != "parser") {
      if (_top.top) {
        _top = _top.top;
        break;
      }
      _top = _top.$parent;
    }
    this.top = _top;
    for (var j = this.nodes.length, item; item = this.nodes[--j]; ) {
      if (item.c)
        continue;
      if (item.name == "img")
        _top.imgList.setItem(item.attrs.i, item.attrs.src);
      else if (item.name == "video" || item.name == "audio") {
        var ctx;
        if (item.name == "video")
          ctx = common_vendor.index.createVideoContext(
            item.attrs.id,
            this
          );
        else if (this.$refs[item.attrs.id])
          ctx = this.$refs[item.attrs.id][0];
        if (ctx) {
          ctx.id = item.attrs.id;
          _top.videoContexts.push(ctx);
        }
      }
    }
  },
  methods: {
    play(e) {
      var contexts = this.top.videoContexts;
      if (contexts.length > 1 && this.top.autopause) {
        for (var i = contexts.length; i--; )
          if (contexts[i].id != e.currentTarget.dataset.id)
            contexts[i].pause();
      }
    },
    imgtap(e) {
      var attrs = e.currentTarget.dataset.attrs;
      if (!attrs.ignore) {
        var preview = true, data = {
          id: e.target.id,
          src: attrs.src,
          ignore: () => preview = false
        };
        global.Parser.onImgtap && global.Parser.onImgtap(data);
        this.top.$emit("imgtap", data);
        if (preview) {
          var urls = this.top.imgList, current = urls[attrs.i] ? parseInt(attrs.i) : (urls = [attrs.src], 0);
          common_vendor.index.previewImage({
            current,
            urls
          });
        }
      }
    },
    loadImg(e) {
      var i = e.currentTarget.dataset.i;
      if (this.lazyLoad && !this.controls[i])
        this.$set(this.controls, i, 1);
      else if (this.loading && this.controls[i] != 2)
        this.$set(this.controls, i, 2);
    },
    linkpress(e) {
      var jump = true, attrs = e.currentTarget.dataset.attrs;
      attrs.ignore = () => jump = false;
      global.Parser.onLinkpress && global.Parser.onLinkpress(attrs);
      this.top.$emit("linkpress", attrs);
      if (jump) {
        if (attrs["app-id"]) {
          return common_vendor.index.navigateToMiniProgram({
            appId: attrs["app-id"],
            path: attrs.path
          });
        }
        if (attrs.href) {
          if (attrs.href[0] == "#") {
            if (this.top.useAnchor)
              this.top.navigateTo({
                id: attrs.href.substring(1)
              });
          } else if (attrs.href.indexOf("http") == 0 || attrs.href.indexOf("//") == 0) {
            common_vendor.index.setClipboardData({
              data: attrs.href,
              success: () => common_vendor.index.showToast({
                title: "链接已复制"
              })
            });
          } else
            common_vendor.index.navigateTo({
              url: attrs.href,
              fail() {
                common_vendor.index.switchTab({
                  url: attrs.href
                });
              }
            });
        }
      }
    },
    error(e) {
      var target = e.currentTarget, source = target.dataset.source, i = target.dataset.i;
      if (source == "video" || source == "audio") {
        var index = this.controls[i] ? this.controls[i].i + 1 : 1;
        if (index < this.nodes[i].attrs.source.length)
          this.$set(this.controls, i, index);
        if (e.detail.__args__)
          e.detail = e.detail.__args__[0];
      }
      this.top && this.top.$emit("error", {
        source,
        target,
        errMsg: e.detail.errMsg
      });
    },
    _loadVideo(e) {
      this.$set(this.controls, e.target.dataset.i, 0);
    }
  }
};
if (!Array) {
  const _component_trees = common_vendor.resolveComponent("trees");
  _component_trees();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($props.nodes, (n, i, i0) => {
      return common_vendor.e({
        a: n.name == "img"
      }, n.name == "img" ? {
        b: [{
          attrs: {
            src: $props.loading && ($data.controls[i] || 0) < 2 ? $props.loading : $props.lazyLoad && !$data.controls[i] ? $data.placeholder : $data.controls[i] == 3 ? $data.errorImg : n.attrs.src || "",
            alt: n.attrs.alt || "",
            width: n.attrs.width || "",
            style: "max-width:100%;display:block" + (n.attrs.height ? ";height:" + n.attrs.height : "")
          },
          name: "img"
        }],
        c: $props.lazyLoad && !$data.controls[i] ? $data.placeholder : n.attrs.src,
        d: $props.lazyLoad,
        e: !n.attrs.ignore,
        f: i,
        g: n.attrs.i,
        h: common_vendor.o((...args) => $options.loadImg && $options.loadImg(...args), i),
        i: common_vendor.o((...args) => $options.error && $options.error(...args), i),
        j: common_vendor.n("_img " + n.attrs.class),
        k: common_vendor.s(n.attrs.style),
        l: n.attrs,
        m: common_vendor.o((...args) => $options.imgtap && $options.imgtap(...args), i)
      } : n.type == "text" ? {
        o: common_vendor.t(n.text)
      } : n.name == "br" ? {} : (n.lazyLoad && !n.attrs.autoplay || n.name == "video" && !$data.loadVideo) && $data.controls[i] == void 0 ? {
        r: n.attrs.id,
        s: common_vendor.n("_video " + (n.attrs.class || "")),
        t: common_vendor.s(n.attrs.style),
        v: i,
        w: common_vendor.o((...args) => $options._loadVideo && $options._loadVideo(...args), i)
      } : n.name == "video" ? {
        y: n.attrs.id,
        z: common_vendor.n(n.attrs.class),
        A: common_vendor.s(n.attrs.style),
        B: n.attrs.autoplay || $data.controls[i] == 0,
        C: n.attrs.controls,
        D: n.attrs.loop,
        E: n.attrs.muted,
        F: n.attrs.poster,
        G: n.attrs.source[$data.controls[i] || 0],
        H: n.attrs["unit-id"],
        I: n.attrs.id,
        J: i,
        K: common_vendor.o((...args) => $options.error && $options.error(...args), i),
        L: common_vendor.o((...args) => $options.play && $options.play(...args), i)
      } : n.name == "audio" ? {
        N: n.attrs.id,
        O: common_vendor.n(n.attrs.class),
        P: common_vendor.s(n.attrs.style),
        Q: n.attrs.author,
        R: n.attrs.autoplay,
        S: n.attrs.controls,
        T: n.attrs.loop,
        U: n.attrs.name,
        V: n.attrs.poster,
        W: n.attrs.source[$data.controls[i] || 0],
        X: i,
        Y: n.attrs.id,
        Z: common_vendor.o((...args) => $options.error && $options.error(...args), i),
        aa: common_vendor.o((...args) => $options.play && $options.play(...args), i)
      } : n.name == "a" ? {
        ac: "dd7d7a00-0-" + i0,
        ad: common_vendor.p({
          nodes: n.children
        }),
        ae: n.attrs.id,
        af: common_vendor.n("_a " + (n.attrs.class || "")),
        ag: common_vendor.s(n.attrs.style),
        ah: n.attrs,
        ai: common_vendor.o((...args) => $options.linkpress && $options.linkpress(...args), i)
      } : n.name == "li" ? common_vendor.e({
        ak: n.type == "ol"
      }, n.type == "ol" ? {
        al: common_vendor.t(n.num)
      } : common_vendor.e({
        am: n.floor % 3 == 0
      }, n.floor % 3 == 0 ? {} : n.floor % 3 == 2 ? {} : {}, {
        an: n.floor % 3 == 2
      }), {
        ao: "dd7d7a00-1-" + i0,
        ap: common_vendor.p({
          nodes: n.children,
          lazyLoad: $props.lazyLoad,
          loading: $props.loading
        }),
        aq: n.attrs.id,
        ar: common_vendor.n(n.attrs.class),
        as: common_vendor.s((n.attrs.style || "") + ";display:flex")
      }) : n.name == "table" && n.c ? {
        av: common_vendor.f(n.children, (tbody, o, i1) => {
          return {
            a: common_vendor.f(tbody.children, (tr, p, i2) => {
              return common_vendor.e({
                a: tr.name == "td"
              }, tr.name == "td" ? {
                b: "dd7d7a00-2-" + i0 + "-" + i1 + "-" + i2,
                c: common_vendor.p({
                  nodes: tr.children
                })
              } : {
                d: common_vendor.f(tr.children, (td, q, i3) => {
                  return {
                    a: q,
                    b: common_vendor.n(td.attrs.class),
                    c: common_vendor.s((td.attrs.style || "") + (td.name[0] == "t" ? ";display:table-" + (td.name == "tr" ? "row" : "cell") : "")),
                    d: "dd7d7a00-3-" + i0 + "-" + i1 + "-" + i2 + "-" + i3,
                    e: common_vendor.p({
                      nodes: td.children
                    })
                  };
                })
              }, {
                e: p,
                f: common_vendor.n(tr.attrs.class),
                g: common_vendor.s((tr.attrs.style || "") + (tr.name[0] == "t" ? ";display:table-" + (tr.name == "tr" ? "row" : "cell") : ""))
              });
            }),
            b: o,
            c: common_vendor.n(tbody.attrs.class),
            d: common_vendor.s((tbody.attrs.style || "") + (tbody.name[0] == "t" ? ";display:table-" + (tbody.name == "tr" ? "row" : "row-group") : ""))
          };
        }),
        aw: n.attrs.id,
        ax: common_vendor.n(n.attrs.class),
        ay: common_vendor.s((n.attrs.style || "") + ";display:table")
      } : common_vendor.e({
        az: n.attrs.id,
        aA: common_vendor.n("_p __" + n.name),
        aB: [n]
      }, {
        aC: common_vendor.n((n.attrs.id || "") + " _" + n.name + " " + (n.attrs.class || "")),
        aD: common_vendor.s(n.attrs.style),
        aE: "dd7d7a00-4-" + i0,
        aF: common_vendor.p({
          nodes: n.children,
          lazyLoad: $props.lazyLoad,
          loading: $props.loading
        })
      }), {
        n: n.type == "text",
        p: n.name == "br",
        q: (n.lazyLoad && !n.attrs.autoplay || n.name == "video" && !$data.loadVideo) && $data.controls[i] == void 0,
        x: n.name == "video",
        M: n.name == "audio",
        ab: n.name == "a",
        aj: n.name == "li",
        at: n.name == "table" && n.c,
        aG: i
      });
    })
  };
}
if (typeof block0 === "function")
  block0(_sfc_main);
if (typeof block1 === "function")
  block1(_sfc_main);
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createComponent(Component);
const QzovQXBwcy9XZWNoYXRQcm9ncmFtcy9Gb29kTWVudS9jb21wb25lbnRzL2p5Zi1wYXJzZXIvbGlicy90cmVlcy52dWU = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null
}, Symbol.toStringTag, { value: "Module" }));
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/components/jyf-parser/libs/trees.js.map
