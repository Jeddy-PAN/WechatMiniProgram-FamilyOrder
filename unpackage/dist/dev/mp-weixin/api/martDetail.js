"use strict";
const banner = "/static/images/mall/me_img_banner_mall.png";
const describe = `
	<div style="padding: 24rpx 0; color: #2f2f2f; line-height: 1.8;">
		<p style="margin-bottom: 24rpx;">Template product detail content for the family ordering app.</p>
		<p style="margin-bottom: 24rpx;">Replace this block later with real dish notes, package rules, serving size, delivery notes, and API-driven content.</p>
		<img src="${banner}" style="display: block; width: 100%; margin-bottom: 24rpx;" />
		<p style="margin-bottom: 24rpx;">All images in this section now use local project assets instead of third-party brand CDN resources.</p>
		<img src="${banner}" style="display: block; width: 100%;" />
	</div>
`;
const martDetail = {
  storeId: 9203,
  storeIdList: null,
  id: 308158,
  itemNo: "TEMPLATE-MART-001",
  barcode: "FAMILY-MENU-001",
  name: "Family Dining Tumbler",
  categoryId: 5008066737,
  labelId: null,
  labelName: null,
  brand: "Family Menu",
  categoryDTO: {
    id: 5008066737,
    parentId: null,
    category: "Kitchen Goods",
    categoryImgUrl: banner,
    status: 1,
    seq: 1,
    isLeaf: 1,
    industryId: 3,
    name: null,
    imgUrl: null,
    imgUrlValue: null,
    childrenCategory: [],
    parentCategory: null,
    outCategoryIdList: null
  },
  salePrice: 14800,
  labelPrice: 16800,
  memberPrice: 13800,
  itemSalesVolume: 5735,
  virtualSalesVolume: 0,
  isShelf: 1,
  itemStock: 626,
  itemWithholdStock: 0,
  describe,
  status: 1,
  thumbnail: banner,
  tag1: 0,
  unit: "pc",
  paySubtractStock: false,
  itemOrder: 0,
  createTime: "2020-04-22 11:17:26",
  updateTime: "2020-05-25 00:47:00",
  costPrice: 0,
  freight: 1200,
  weight: 0,
  placeOfOrigin: "Guangzhou",
  shelfLife: null,
  shelfLifeUnit: 0,
  deliveryTimeType: 1,
  deliveryTime: null,
  daysAfterBuy: 1,
  daysAfterBuyRange: "1-3",
  preSellStartTime: null,
  preSellEndTime: null,
  freightTemplateId: 21,
  invoiceTemplateId: null,
  length: null,
  width: null,
  height: null,
  volume: null,
  subName: "Template item used as placeholder data for the product detail page.",
  peopleLimitAmount: null,
  placeOfDispatch: "Guangzhou Warehouse",
  shelfTime: "2020-05-23T02:04:50.000+0000",
  preSell: false,
  materialUrls: [banner, banner, banner, banner, banner],
  skuTreeList: [{
    keyId: 116,
    attrKeySort: 0,
    keyName: "Color",
    showImage: 0,
    treeValList: [{
      valId: 1700,
      attrValSort: 0,
      valName: "Cream",
      imageId: null,
      imageUrl: null
    }, {
      valId: 1701,
      attrValSort: 1,
      valName: "Mint",
      imageId: null,
      imageUrl: null
    }, {
      valId: 1707,
      attrValSort: 2,
      valName: "Coral",
      imageId: null,
      imageUrl: null
    }]
  }],
  skuInfoList: [{
    skuId: 12410,
    skuBarcode: "50100830",
    salePrice: 14800,
    labelPrice: 16800,
    memberPrice: 13800,
    stock: 120,
    withholdStock: 0,
    skuInfoNames: [{
      keyId: 116,
      attrKeySort: 0,
      keyName: "Color",
      valId: 1700,
      attrValSort: null,
      valName: "Cream"
    }],
    itemNo: "TEMPLATE-MART-001"
  }, {
    skuId: 12411,
    skuBarcode: "50100831",
    salePrice: 14800,
    labelPrice: 16800,
    memberPrice: 13800,
    stock: 95,
    withholdStock: 0,
    skuInfoNames: [{
      keyId: 116,
      attrKeySort: 0,
      keyName: "Color",
      valId: 1701,
      attrValSort: null,
      valName: "Mint"
    }],
    itemNo: "TEMPLATE-MART-001"
  }, {
    skuId: 12412,
    skuBarcode: "50100832",
    salePrice: 14800,
    labelPrice: 16800,
    memberPrice: 13800,
    stock: 86,
    withholdStock: 0,
    skuInfoNames: [{
      keyId: 116,
      attrKeySort: 0,
      keyName: "Color",
      valId: 1707,
      attrValSort: null,
      valName: "Coral"
    }],
    itemNo: "TEMPLATE-MART-001"
  }]
};
exports.martDetail = martDetail;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/martDetail.js.map
