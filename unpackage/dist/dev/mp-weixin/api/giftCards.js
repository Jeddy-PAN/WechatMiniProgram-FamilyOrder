"use strict";
const banner = "/static/images/mall/me_img_banner_mall.png";
const commonSkus = [
  {
    id: 2400,
    no: "39010184",
    price: "60",
    is_enabled: 1,
    left_stock: 999881,
    all_stock: 999999,
    card_amount: "60.00",
    card_discount_amount: "0.00"
  },
  {
    id: 2401,
    no: "39010185",
    price: "100",
    is_enabled: 1,
    left_stock: 999917,
    all_stock: 999999,
    card_amount: "100.00",
    card_discount_amount: "0.00"
  },
  {
    id: 2402,
    no: "39010186",
    price: "300",
    is_enabled: 1,
    left_stock: 999967,
    all_stock: 999999,
    card_amount: "300.00",
    card_discount_amount: "0.00"
  }
];
const giftCards = [
  {
    id: 39,
    name: "家庭经典卡",
    sort: 1,
    product_list: [
      {
        id: 1063,
        name: "家庭常备卡",
        no: "2005092118946063",
        category_id: 39,
        is_enable: 1,
        image_url: banner,
        sku_list: commonSkus,
        apply_shop: "适用于当前模板内的家庭点餐场景。",
        available_period: "全天",
        use_need_knows: [
          "购买后可在我的礼品卡中查看。",
          "礼品卡为模板演示数据，不涉及真实支付。",
          "后续可替换为真实后端礼品卡接口。"
        ],
        description: "适合家庭日常点餐的通用礼品卡。",
        label: "",
        sort: 1
      },
      {
        id: 1062,
        name: "周末聚餐卡",
        no: "2005098240053332",
        category_id: 39,
        is_enable: 1,
        image_url: banner,
        sku_list: commonSkus,
        apply_shop: "适用于周末家庭聚餐或多人下单场景。",
        available_period: "全天",
        use_need_knows: [
          "购买后可在我的礼品卡中查看。",
          "礼品卡为模板演示数据，不涉及真实支付。",
          "可按你的业务规则扩展不同面额。"
        ],
        description: "适合家庭聚餐和节假日备餐。",
        label: "",
        sort: 2
      }
    ]
  },
  {
    id: 40,
    name: "节日心意卡",
    sort: 2,
    product_list: [
      {
        id: 1073,
        name: "生日心意卡",
        no: "2005206676227386",
        category_id: 40,
        is_enable: 1,
        image_url: banner,
        sku_list: commonSkus,
        apply_shop: "适用于家庭生日、纪念日等提醒场景。",
        available_period: "全天",
        use_need_knows: [
          "购买后可在我的礼品卡中查看。",
          "礼品卡为模板演示数据，不涉及真实支付。",
          "适合后续扩展赠送关系、收卡人等字段。"
        ],
        description: "适合生日、纪念日或家庭庆祝场景。",
        label: "",
        sort: 1
      },
      {
        id: 1072,
        name: "节日祝福卡",
        no: "2005205125872416",
        category_id: 40,
        is_enable: 1,
        image_url: banner,
        sku_list: commonSkus,
        apply_shop: "适用于节日问候或家庭赠礼场景。",
        available_period: "全天",
        use_need_knows: [
          "购买后可在我的礼品卡中查看。",
          "礼品卡为模板演示数据，不涉及真实支付。",
          "后续可接入真实发卡和核销接口。"
        ],
        description: "适合节日问候和家庭送礼。",
        label: "",
        sort: 2
      }
    ]
  }
];
exports.giftCards = giftCards;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/giftCards.js.map
