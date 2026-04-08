"use strict";
const menuIcons = {
  poultry: "/static/images/home/home_icon_waimai1.png",
  beef: "/static/images/home/home_icon_qiye1.png",
  pork: "/static/images/my/me_icon_wallet.png",
  seafood: "/static/images/order/icon_map.png",
  vegetable: "/static/images/my/me_icon_points.png",
  bean: "/static/images/my/me_icon_quan.png",
  soup: "/static/images/home/home_icon_baihuo1.png",
  staple: "/static/images/home/home_icon_ziqu1.png",
  fruit: "/static/images/common/star_normal.png",
  drink: "/static/images/home/home_icon_erweima.png"
};
const mealImages = {
  a: "/static/images/home/home_pic_meal1.jpg",
  b: "/static/images/home/home_pic_meal2.jpg",
  c: "/static/images/home/home_pic_meal3.jpg",
  d: "/static/images/mall/me_img_banner_mall.png"
};
const labelColors = {
  primary: "#8BB58F",
  soft: "#A8C7A4",
  deep: "#6F8F75"
};
function product({
  id,
  name,
  description,
  categoryId,
  price,
  image,
  labels,
  sort,
  materials
}) {
  return {
    id,
    name,
    no: `FM${id}`,
    description,
    label: "",
    category_id: categoryId,
    is_single: !materials,
    support_takeaway: 1,
    sort,
    images: [{ id, url: image }],
    name_image: "",
    show_trademark: false,
    activity_ids: [],
    labels,
    materials,
    is_premade: "0",
    remark: "",
    is_enable: 1,
    price: `${price}`,
    is_sold_out_forever: 0,
    is_tied_product: 0,
    has_box_fee: 0,
    tax_rate: 0,
    un_include_tax_price: price
  };
}
const categories = [
  {
    id: 1,
    name: "禽蛋",
    sort: 1,
    category_image_url: menuIcons.poultry,
    products: [
      product({
        id: 101,
        name: "黄焖鸡块",
        description: "鸡肉软嫩带汁，适合家庭日常下饭。",
        categoryId: 1,
        price: 32,
        image: mealImages.a,
        sort: 1,
        labels: [
          { id: 1, name: "家常", type: 0, label_color: labelColors.primary },
          { id: 2, name: "下饭", type: 0, label_color: labelColors.soft }
        ],
        materials: [
          {
            group_name: "口味",
            values: [
              { id: 1, name: "原味", price: "0", is_selected: true },
              { id: 2, name: "微辣", price: "0", is_selected: false }
            ]
          }
        ]
      }),
      product({
        id: 102,
        name: "番茄滑蛋",
        description: "酸甜开胃，老人和孩子都容易接受。",
        categoryId: 1,
        price: 18,
        image: mealImages.b,
        sort: 2,
        labels: [
          { id: 3, name: "蛋类", type: 0, label_color: labelColors.primary }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 2,
    name: "牛羊",
    sort: 2,
    category_image_url: menuIcons.beef,
    products: [
      product({
        id: 201,
        name: "土豆炖牛腩",
        description: "牛腩软烂，适合周末聚餐或多人共享。",
        categoryId: 2,
        price: 42,
        image: mealImages.c,
        sort: 1,
        labels: [
          { id: 4, name: "硬菜", type: 0, label_color: labelColors.soft }
        ],
        materials: [
          {
            group_name: "分量",
            values: [
              { id: 3, name: "标准份", price: "0", is_selected: true },
              { id: 4, name: "加量 +10", price: "10", is_selected: false }
            ]
          }
        ]
      }),
      product({
        id: 202,
        name: "孜然羊肉",
        description: "香气足，适合喜欢重口味的家庭成员。",
        categoryId: 2,
        price: 39,
        image: mealImages.a,
        sort: 2,
        labels: [
          { id: 5, name: "香辣", type: 0, label_color: labelColors.deep }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 3,
    name: "猪肉",
    sort: 3,
    category_image_url: menuIcons.pork,
    products: [
      product({
        id: 301,
        name: "蒜香排骨",
        description: "肉香浓郁，适合做一顿饭的主菜。",
        categoryId: 3,
        price: 36,
        image: mealImages.b,
        sort: 1,
        labels: [
          { id: 6, name: "招牌", type: 0, label_color: labelColors.soft }
        ]
      }),
      product({
        id: 302,
        name: "回锅肉",
        description: "经典川味家常菜，米饭搭配非常合适。",
        categoryId: 3,
        price: 28,
        image: mealImages.c,
        sort: 2,
        labels: [
          { id: 7, name: "川味", type: 0, label_color: labelColors.primary }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 4,
    name: "海鲜",
    sort: 4,
    category_image_url: menuIcons.seafood,
    products: [
      product({
        id: 401,
        name: "蒜蓉粉丝虾",
        description: "适合聚餐上桌，口味鲜香又有层次。",
        categoryId: 4,
        price: 48,
        image: mealImages.a,
        sort: 1,
        labels: [
          { id: 8, name: "鲜香", type: 0, label_color: labelColors.primary }
        ]
      }),
      product({
        id: 402,
        name: "清蒸鲈鱼",
        description: "口感清爽，适合老人孩子一起吃。",
        categoryId: 4,
        price: 58,
        image: mealImages.d,
        sort: 2,
        labels: [
          { id: 9, name: "清蒸", type: 0, label_color: labelColors.soft }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 5,
    name: "时蔬",
    sort: 5,
    category_image_url: menuIcons.vegetable,
    products: [
      product({
        id: 501,
        name: "清炒西兰花",
        description: "口味清淡，适合搭配肉类主菜平衡餐桌。",
        categoryId: 5,
        price: 16,
        image: mealImages.b,
        sort: 1,
        labels: [
          { id: 10, name: "清淡", type: 0, label_color: labelColors.primary }
        ]
      }),
      product({
        id: 502,
        name: "蒜蓉生菜",
        description: "快手蔬菜菜品，适合日常家庭点餐。",
        categoryId: 5,
        price: 15,
        image: mealImages.c,
        sort: 2,
        labels: [
          { id: 11, name: "快手", type: 0, label_color: labelColors.soft }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 6,
    name: "豆品",
    sort: 6,
    category_image_url: menuIcons.bean,
    products: [
      product({
        id: 601,
        name: "家常麻婆豆腐",
        description: "适合配饭，口味可以根据家人喜好调整。",
        categoryId: 6,
        price: 18,
        image: mealImages.d,
        sort: 1,
        labels: [
          { id: 12, name: "配饭", type: 0, label_color: labelColors.soft }
        ],
        materials: [
          {
            group_name: "辣度",
            values: [
              { id: 5, name: "不辣", price: "0", is_selected: true },
              { id: 6, name: "微辣", price: "0", is_selected: false },
              { id: 7, name: "中辣", price: "0", is_selected: false }
            ]
          }
        ]
      }),
      product({
        id: 602,
        name: "香煎豆腐",
        description: "外香内嫩，适合做一份轻负担家常菜。",
        categoryId: 6,
        price: 20,
        image: mealImages.a,
        sort: 2,
        labels: [
          { id: 13, name: "煎制", type: 0, label_color: labelColors.primary }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 7,
    name: "汤羹",
    sort: 7,
    category_image_url: menuIcons.soup,
    products: [
      product({
        id: 701,
        name: "紫菜蛋花汤",
        description: "清爽开胃，适合在开饭前先来一碗。",
        categoryId: 7,
        price: 12,
        image: mealImages.b,
        sort: 1,
        labels: [
          { id: 14, name: "汤品", type: 0, label_color: labelColors.primary }
        ]
      }),
      product({
        id: 702,
        name: "玉米排骨汤",
        description: "适合家庭聚餐时做一份暖胃汤羹。",
        categoryId: 7,
        price: 26,
        image: mealImages.c,
        sort: 2,
        labels: [
          { id: 15, name: "暖胃", type: 0, label_color: labelColors.soft }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 8,
    name: "主食",
    sort: 8,
    category_image_url: menuIcons.staple,
    products: [
      product({
        id: 801,
        name: "扬州炒饭",
        description: "一份就能吃饱，适合一个人快速解决正餐。",
        categoryId: 8,
        price: 16,
        image: mealImages.d,
        sort: 1,
        labels: [
          { id: 16, name: "饱腹", type: 0, label_color: labelColors.primary }
        ]
      }),
      product({
        id: 802,
        name: "番茄鸡蛋面",
        description: "温和顺口，适合晚餐和夜宵时段。",
        categoryId: 8,
        price: 18,
        image: mealImages.a,
        sort: 2,
        labels: [
          { id: 17, name: "面食", type: 0, label_color: labelColors.soft }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 9,
    name: "水果",
    sort: 9,
    category_image_url: menuIcons.fruit,
    products: [
      product({
        id: 901,
        name: "时令水果拼盘",
        description: "适合饭后分享，也适合当作家庭加餐。",
        categoryId: 9,
        price: 22,
        image: mealImages.b,
        sort: 1,
        labels: [
          { id: 18, name: "饭后", type: 0, label_color: labelColors.soft }
        ]
      }),
      product({
        id: 902,
        name: "哈密瓜切盒",
        description: "清甜爽口，适合夏季家庭点单。",
        categoryId: 9,
        price: 16,
        image: mealImages.c,
        sort: 2,
        labels: [
          { id: 19, name: "清甜", type: 0, label_color: labelColors.primary }
        ]
      })
    ],
    categoryAds: []
  },
  {
    id: 10,
    name: "饮品",
    sort: 10,
    category_image_url: menuIcons.drink,
    products: [
      product({
        id: 1001,
        name: "蜂蜜柠檬水",
        description: "适合搭配重口味菜品，清爽解腻。",
        categoryId: 10,
        price: 10,
        image: mealImages.a,
        sort: 1,
        labels: [
          { id: 20, name: "解腻", type: 0, label_color: labelColors.primary }
        ]
      }),
      product({
        id: 1002,
        name: "酸梅汤",
        description: "冰镇后更适合夏天家庭聚餐搭配。",
        categoryId: 10,
        price: 12,
        image: mealImages.d,
        sort: 2,
        labels: [
          { id: 21, name: "冰饮", type: 0, label_color: labelColors.soft }
        ]
      })
    ],
    categoryAds: []
  }
];
exports.categories = categories;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/categories.js.map
