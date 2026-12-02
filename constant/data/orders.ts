import type { Order } from "../types/order";

export const orders: Order[] = [
  {
    "id": "order-001",
    "reference": "ES-2026-0001",
    "userId": "user-025",
    "items": [
      {
        "productId": "prod-029",
        "quantity": 1,
        "unitPrice": 330000
      },
      {
        "productId": "prod-007",
        "quantity": 1,
        "unitPrice": 590000
      },
      {
        "productId": "prod-071",
        "quantity": 1,
        "unitPrice": 180000
      }
    ],
    "subtotal": 1100000,
    "deliveryFee": 0,
    "total": 1100000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Bonamoussadi, Douala, Cameroun",
    "createdAt": "2026-10-01"
  },
  {
    "id": "order-002",
    "reference": "ES-2026-0002",
    "userId": "user-020",
    "items": [
      {
        "productId": "prod-174",
        "quantity": 1,
        "unitPrice": 210000
      }
    ],
    "subtotal": 210000,
    "deliveryFee": 0,
    "total": 210000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Yaoundé, Cameroun",
    "createdAt": "2026-10-02"
  },
  {
    "id": "order-003",
    "reference": "ES-2026-0003",
    "userId": "user-009",
    "items": [
      {
        "productId": "prod-009",
        "quantity": 1,
        "unitPrice": 90000
      },
      {
        "productId": "prod-008",
        "quantity": 1,
        "unitPrice": 78000
      }
    ],
    "subtotal": 168000,
    "deliveryFee": 0,
    "total": 168000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-03"
  },
  {
    "id": "order-004",
    "reference": "ES-2026-0004",
    "userId": "user-016",
    "items": [
      {
        "productId": "prod-155",
        "quantity": 1,
        "unitPrice": 390000
      },
      {
        "productId": "prod-007",
        "quantity": 2,
        "unitPrice": 590000
      },
      {
        "productId": "prod-144",
        "quantity": 1,
        "unitPrice": 35000
      }
    ],
    "subtotal": 1605000,
    "deliveryFee": 0,
    "total": 1605000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Douala, Cameroun",
    "createdAt": "2026-10-04"
  },
  {
    "id": "order-005",
    "reference": "ES-2026-0005",
    "userId": "user-006",
    "items": [
      {
        "productId": "prod-072",
        "quantity": 2,
        "unitPrice": 95000
      },
      {
        "productId": "prod-002",
        "quantity": 2,
        "unitPrice": 420000
      },
      {
        "productId": "prod-041",
        "quantity": 2,
        "unitPrice": 620000
      }
    ],
    "subtotal": 2270000,
    "deliveryFee": 0,
    "total": 2270000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Yaoundé, Cameroun",
    "createdAt": "2026-10-05"
  },
  {
    "id": "order-006",
    "reference": "ES-2026-0006",
    "userId": "user-004",
    "items": [
      {
        "productId": "prod-087",
        "quantity": 1,
        "unitPrice": 14000
      }
    ],
    "subtotal": 14000,
    "deliveryFee": 2500,
    "total": 16500,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Bonamoussadi, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-06"
  },
  {
    "id": "order-007",
    "reference": "ES-2026-0007",
    "userId": "user-003",
    "items": [
      {
        "productId": "prod-025",
        "quantity": 2,
        "unitPrice": 260000
      },
      {
        "productId": "prod-092",
        "quantity": 2,
        "unitPrice": 180000
      }
    ],
    "subtotal": 880000,
    "deliveryFee": 0,
    "total": 880000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Akwa, Douala, Cameroun",
    "createdAt": "2026-10-07"
  },
  {
    "id": "order-008",
    "reference": "ES-2026-0008",
    "userId": "user-022",
    "items": [
      {
        "productId": "prod-118",
        "quantity": 2,
        "unitPrice": 590000
      },
      {
        "productId": "prod-138",
        "quantity": 1,
        "unitPrice": 9000
      },
      {
        "productId": "prod-032",
        "quantity": 2,
        "unitPrice": 780000
      }
    ],
    "subtotal": 2749000,
    "deliveryFee": 0,
    "total": 2749000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Yaoundé, Cameroun",
    "createdAt": "2026-10-08"
  },
  {
    "id": "order-009",
    "reference": "ES-2026-0009",
    "userId": "user-011",
    "items": [
      {
        "productId": "prod-093",
        "quantity": 1,
        "unitPrice": 25000
      },
      {
        "productId": "prod-148",
        "quantity": 1,
        "unitPrice": 8000
      },
      {
        "productId": "prod-050",
        "quantity": 1,
        "unitPrice": 510000
      }
    ],
    "subtotal": 543000,
    "deliveryFee": 0,
    "total": 543000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-09"
  },
  {
    "id": "order-010",
    "reference": "ES-2026-0010",
    "userId": "user-014",
    "items": [
      {
        "productId": "prod-060",
        "quantity": 1,
        "unitPrice": 490000
      }
    ],
    "subtotal": 490000,
    "deliveryFee": 0,
    "total": 490000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Douala, Cameroun",
    "createdAt": "2026-10-10"
  },
  {
    "id": "order-011",
    "reference": "ES-2026-0011",
    "userId": "user-013",
    "items": [
      {
        "productId": "prod-117",
        "quantity": 2,
        "unitPrice": 410000
      },
      {
        "productId": "prod-163",
        "quantity": 1,
        "unitPrice": 115000
      }
    ],
    "subtotal": 935000,
    "deliveryFee": 0,
    "total": 935000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Yaoundé, Cameroun",
    "createdAt": "2026-10-11"
  },
  {
    "id": "order-012",
    "reference": "ES-2026-0012",
    "userId": "user-021",
    "items": [
      {
        "productId": "prod-054",
        "quantity": 2,
        "unitPrice": 330000
      },
      {
        "productId": "prod-172",
        "quantity": 1,
        "unitPrice": 32000
      }
    ],
    "subtotal": 692000,
    "deliveryFee": 0,
    "total": 692000,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Akwa, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-12"
  },
  {
    "id": "order-013",
    "reference": "ES-2026-0013",
    "userId": "user-010",
    "items": [
      {
        "productId": "prod-044",
        "quantity": 1,
        "unitPrice": 1050000
      },
      {
        "productId": "prod-137",
        "quantity": 2,
        "unitPrice": 22000
      },
      {
        "productId": "prod-063",
        "quantity": 2,
        "unitPrice": 42000
      }
    ],
    "subtotal": 1178000,
    "deliveryFee": 0,
    "total": 1178000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Bastos, Douala, Cameroun",
    "createdAt": "2026-10-13"
  },
  {
    "id": "order-014",
    "reference": "ES-2026-0014",
    "userId": "user-003",
    "items": [
      {
        "productId": "prod-177",
        "quantity": 2,
        "unitPrice": 280000
      },
      {
        "productId": "prod-143",
        "quantity": 1,
        "unitPrice": 12000
      },
      {
        "productId": "prod-057",
        "quantity": 1,
        "unitPrice": 950000
      }
    ],
    "subtotal": 1522000,
    "deliveryFee": 0,
    "total": 1522000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Yaoundé, Cameroun",
    "createdAt": "2026-10-14"
  },
  {
    "id": "order-015",
    "reference": "ES-2026-0015",
    "userId": "user-020",
    "items": [
      {
        "productId": "prod-103",
        "quantity": 1,
        "unitPrice": 30000
      },
      {
        "productId": "prod-069",
        "quantity": 1,
        "unitPrice": 65000
      }
    ],
    "subtotal": 95000,
    "deliveryFee": 2500,
    "total": 97500,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-15"
  },
  {
    "id": "order-016",
    "reference": "ES-2026-0016",
    "userId": "user-006",
    "items": [
      {
        "productId": "prod-081",
        "quantity": 2,
        "unitPrice": 15000
      },
      {
        "productId": "prod-055",
        "quantity": 2,
        "unitPrice": 460000
      },
      {
        "productId": "prod-168",
        "quantity": 2,
        "unitPrice": 230000
      }
    ],
    "subtotal": 1410000,
    "deliveryFee": 0,
    "total": 1410000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Douala, Cameroun",
    "createdAt": "2026-10-16"
  },
  {
    "id": "order-017",
    "reference": "ES-2026-0017",
    "userId": "user-020",
    "items": [
      {
        "productId": "prod-036",
        "quantity": 2,
        "unitPrice": 330000
      },
      {
        "productId": "prod-064",
        "quantity": 2,
        "unitPrice": 18000
      }
    ],
    "subtotal": 696000,
    "deliveryFee": 0,
    "total": 696000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Yaoundé, Cameroun",
    "createdAt": "2026-10-17"
  },
  {
    "id": "order-018",
    "reference": "ES-2026-0018",
    "userId": "user-004",
    "items": [
      {
        "productId": "prod-093",
        "quantity": 1,
        "unitPrice": 25000
      },
      {
        "productId": "prod-057",
        "quantity": 2,
        "unitPrice": 950000
      }
    ],
    "subtotal": 1925000,
    "deliveryFee": 0,
    "total": 1925000,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Bastos, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-18"
  },
  {
    "id": "order-019",
    "reference": "ES-2026-0019",
    "userId": "user-022",
    "items": [
      {
        "productId": "prod-029",
        "quantity": 1,
        "unitPrice": 330000
      }
    ],
    "subtotal": 330000,
    "deliveryFee": 0,
    "total": 330000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Makepe, Douala, Cameroun",
    "createdAt": "2026-10-19"
  },
  {
    "id": "order-020",
    "reference": "ES-2026-0020",
    "userId": "user-021",
    "items": [
      {
        "productId": "prod-175",
        "quantity": 2,
        "unitPrice": 145000
      }
    ],
    "subtotal": 290000,
    "deliveryFee": 0,
    "total": 290000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Yaoundé, Cameroun",
    "createdAt": "2026-10-20"
  },
  {
    "id": "order-021",
    "reference": "ES-2026-0021",
    "userId": "user-021",
    "items": [
      {
        "productId": "prod-099",
        "quantity": 2,
        "unitPrice": 210000
      }
    ],
    "subtotal": 420000,
    "deliveryFee": 0,
    "total": 420000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-21"
  },
  {
    "id": "order-022",
    "reference": "ES-2026-0022",
    "userId": "user-023",
    "items": [
      {
        "productId": "prod-136",
        "quantity": 1,
        "unitPrice": 55000
      },
      {
        "productId": "prod-065",
        "quantity": 1,
        "unitPrice": 390000
      }
    ],
    "subtotal": 445000,
    "deliveryFee": 0,
    "total": 445000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Douala, Cameroun",
    "createdAt": "2026-10-22"
  },
  {
    "id": "order-023",
    "reference": "ES-2026-0023",
    "userId": "user-007",
    "items": [
      {
        "productId": "prod-069",
        "quantity": 1,
        "unitPrice": 65000
      },
      {
        "productId": "prod-165",
        "quantity": 2,
        "unitPrice": 520000
      },
      {
        "productId": "prod-088",
        "quantity": 2,
        "unitPrice": 115000
      }
    ],
    "subtotal": 1335000,
    "deliveryFee": 0,
    "total": 1335000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Yaoundé, Cameroun",
    "createdAt": "2026-10-23"
  },
  {
    "id": "order-024",
    "reference": "ES-2026-0024",
    "userId": "user-022",
    "items": [
      {
        "productId": "prod-001",
        "quantity": 1,
        "unitPrice": 85000
      },
      {
        "productId": "prod-068",
        "quantity": 1,
        "unitPrice": 25000
      }
    ],
    "subtotal": 110000,
    "deliveryFee": 2500,
    "total": 112500,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Makepe, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-24"
  },
  {
    "id": "order-025",
    "reference": "ES-2026-0025",
    "userId": "user-013",
    "items": [
      {
        "productId": "prod-164",
        "quantity": 1,
        "unitPrice": 22000
      },
      {
        "productId": "prod-130",
        "quantity": 1,
        "unitPrice": 850000
      }
    ],
    "subtotal": 872000,
    "deliveryFee": 0,
    "total": 872000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Centre-ville, Douala, Cameroun",
    "createdAt": "2026-10-25"
  },
  {
    "id": "order-026",
    "reference": "ES-2026-0026",
    "userId": "user-021",
    "items": [
      {
        "productId": "prod-139",
        "quantity": 1,
        "unitPrice": 65000
      }
    ],
    "subtotal": 65000,
    "deliveryFee": 2500,
    "total": 67500,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Yaoundé, Cameroun",
    "createdAt": "2026-10-26"
  },
  {
    "id": "order-027",
    "reference": "ES-2026-0027",
    "userId": "user-011",
    "items": [
      {
        "productId": "prod-126",
        "quantity": 1,
        "unitPrice": 310000
      },
      {
        "productId": "prod-005",
        "quantity": 2,
        "unitPrice": 115000
      }
    ],
    "subtotal": 540000,
    "deliveryFee": 0,
    "total": 540000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-27"
  },
  {
    "id": "order-028",
    "reference": "ES-2026-0028",
    "userId": "user-020",
    "items": [
      {
        "productId": "prod-015",
        "quantity": 1,
        "unitPrice": 185000
      }
    ],
    "subtotal": 185000,
    "deliveryFee": 0,
    "total": 185000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Douala, Cameroun",
    "createdAt": "2026-10-28"
  },
  {
    "id": "order-029",
    "reference": "ES-2026-0029",
    "userId": "user-004",
    "items": [
      {
        "productId": "prod-022",
        "quantity": 2,
        "unitPrice": 520000
      }
    ],
    "subtotal": 1040000,
    "deliveryFee": 0,
    "total": 1040000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Yaoundé, Cameroun",
    "createdAt": "2026-10-29"
  },
  {
    "id": "order-030",
    "reference": "ES-2026-0030",
    "userId": "user-008",
    "items": [
      {
        "productId": "prod-033",
        "quantity": 1,
        "unitPrice": 420000
      },
      {
        "productId": "prod-169",
        "quantity": 2,
        "unitPrice": 42000
      },
      {
        "productId": "prod-122",
        "quantity": 2,
        "unitPrice": 650000
      }
    ],
    "subtotal": 1804000,
    "deliveryFee": 0,
    "total": 1804000,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Centre-ville, Ngaoundéré, Cameroun",
    "createdAt": "2026-10-30"
  },
  {
    "id": "order-031",
    "reference": "ES-2026-0031",
    "userId": "user-018",
    "items": [
      {
        "productId": "prod-177",
        "quantity": 2,
        "unitPrice": 280000
      },
      {
        "productId": "prod-052",
        "quantity": 2,
        "unitPrice": 450000
      },
      {
        "productId": "prod-080",
        "quantity": 2,
        "unitPrice": 18000
      }
    ],
    "subtotal": 1496000,
    "deliveryFee": 0,
    "total": 1496000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Bonamoussadi, Douala, Cameroun",
    "createdAt": "2026-10-31"
  },
  {
    "id": "order-032",
    "reference": "ES-2026-0032",
    "userId": "user-012",
    "items": [
      {
        "productId": "prod-031",
        "quantity": 1,
        "unitPrice": 360000
      },
      {
        "productId": "prod-064",
        "quantity": 1,
        "unitPrice": 18000
      }
    ],
    "subtotal": 378000,
    "deliveryFee": 0,
    "total": 378000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Yaoundé, Cameroun",
    "createdAt": "2026-11-01"
  },
  {
    "id": "order-033",
    "reference": "ES-2026-0033",
    "userId": "user-020",
    "items": [
      {
        "productId": "prod-151",
        "quantity": 1,
        "unitPrice": 210000
      }
    ],
    "subtotal": 210000,
    "deliveryFee": 0,
    "total": 210000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-02"
  },
  {
    "id": "order-034",
    "reference": "ES-2026-0034",
    "userId": "user-024",
    "items": [
      {
        "productId": "prod-002",
        "quantity": 1,
        "unitPrice": 420000
      }
    ],
    "subtotal": 420000,
    "deliveryFee": 0,
    "total": 420000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Douala, Cameroun",
    "createdAt": "2026-11-03"
  },
  {
    "id": "order-035",
    "reference": "ES-2026-0035",
    "userId": "user-018",
    "items": [
      {
        "productId": "prod-016",
        "quantity": 1,
        "unitPrice": 145000
      },
      {
        "productId": "prod-059",
        "quantity": 2,
        "unitPrice": 440000
      },
      {
        "productId": "prod-018",
        "quantity": 1,
        "unitPrice": 135000
      }
    ],
    "subtotal": 1160000,
    "deliveryFee": 0,
    "total": 1160000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Yaoundé, Cameroun",
    "createdAt": "2026-11-04"
  },
  {
    "id": "order-036",
    "reference": "ES-2026-0036",
    "userId": "user-008",
    "items": [
      {
        "productId": "prod-072",
        "quantity": 2,
        "unitPrice": 95000
      }
    ],
    "subtotal": 190000,
    "deliveryFee": 0,
    "total": 190000,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Bonamoussadi, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-05"
  },
  {
    "id": "order-037",
    "reference": "ES-2026-0037",
    "userId": "user-015",
    "items": [
      {
        "productId": "prod-034",
        "quantity": 2,
        "unitPrice": 390000
      },
      {
        "productId": "prod-147",
        "quantity": 1,
        "unitPrice": 38000
      },
      {
        "productId": "prod-148",
        "quantity": 2,
        "unitPrice": 8000
      }
    ],
    "subtotal": 834000,
    "deliveryFee": 0,
    "total": 834000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Akwa, Douala, Cameroun",
    "createdAt": "2026-11-06"
  },
  {
    "id": "order-038",
    "reference": "ES-2026-0038",
    "userId": "user-023",
    "items": [
      {
        "productId": "prod-025",
        "quantity": 1,
        "unitPrice": 260000
      }
    ],
    "subtotal": 260000,
    "deliveryFee": 0,
    "total": 260000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Yaoundé, Cameroun",
    "createdAt": "2026-11-07"
  },
  {
    "id": "order-039",
    "reference": "ES-2026-0039",
    "userId": "user-025",
    "items": [
      {
        "productId": "prod-091",
        "quantity": 2,
        "unitPrice": 125000
      },
      {
        "productId": "prod-109",
        "quantity": 2,
        "unitPrice": 360000
      }
    ],
    "subtotal": 970000,
    "deliveryFee": 0,
    "total": 970000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-08"
  },
  {
    "id": "order-040",
    "reference": "ES-2026-0040",
    "userId": "user-003",
    "items": [
      {
        "productId": "prod-173",
        "quantity": 1,
        "unitPrice": 18000
      }
    ],
    "subtotal": 18000,
    "deliveryFee": 2500,
    "total": 20500,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Douala, Cameroun",
    "createdAt": "2026-11-09"
  },
  {
    "id": "order-041",
    "reference": "ES-2026-0041",
    "userId": "user-008",
    "items": [
      {
        "productId": "prod-087",
        "quantity": 1,
        "unitPrice": 14000
      },
      {
        "productId": "prod-028",
        "quantity": 1,
        "unitPrice": 295000
      }
    ],
    "subtotal": 309000,
    "deliveryFee": 0,
    "total": 309000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Yaoundé, Cameroun",
    "createdAt": "2026-11-10"
  },
  {
    "id": "order-042",
    "reference": "ES-2026-0042",
    "userId": "user-009",
    "items": [
      {
        "productId": "prod-115",
        "quantity": 1,
        "unitPrice": 1150000
      },
      {
        "productId": "prod-036",
        "quantity": 2,
        "unitPrice": 330000
      },
      {
        "productId": "prod-109",
        "quantity": 2,
        "unitPrice": 360000
      }
    ],
    "subtotal": 2530000,
    "deliveryFee": 0,
    "total": 2530000,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Akwa, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-11"
  },
  {
    "id": "order-043",
    "reference": "ES-2026-0043",
    "userId": "user-003",
    "items": [
      {
        "productId": "prod-114",
        "quantity": 1,
        "unitPrice": 510000
      }
    ],
    "subtotal": 510000,
    "deliveryFee": 0,
    "total": 510000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Bastos, Douala, Cameroun",
    "createdAt": "2026-11-12"
  },
  {
    "id": "order-044",
    "reference": "ES-2026-0044",
    "userId": "user-017",
    "items": [
      {
        "productId": "prod-139",
        "quantity": 1,
        "unitPrice": 65000
      },
      {
        "productId": "prod-004",
        "quantity": 1,
        "unitPrice": 145000
      },
      {
        "productId": "prod-024",
        "quantity": 2,
        "unitPrice": 125000
      }
    ],
    "subtotal": 460000,
    "deliveryFee": 0,
    "total": 460000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Yaoundé, Cameroun",
    "createdAt": "2026-11-13"
  },
  {
    "id": "order-045",
    "reference": "ES-2026-0045",
    "userId": "user-014",
    "items": [
      {
        "productId": "prod-055",
        "quantity": 1,
        "unitPrice": 460000
      },
      {
        "productId": "prod-103",
        "quantity": 1,
        "unitPrice": 30000
      }
    ],
    "subtotal": 490000,
    "deliveryFee": 0,
    "total": 490000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-14"
  },
  {
    "id": "order-046",
    "reference": "ES-2026-0046",
    "userId": "user-016",
    "items": [
      {
        "productId": "prod-100",
        "quantity": 2,
        "unitPrice": 310000
      }
    ],
    "subtotal": 620000,
    "deliveryFee": 0,
    "total": 620000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Douala, Cameroun",
    "createdAt": "2026-11-15"
  },
  {
    "id": "order-047",
    "reference": "ES-2026-0047",
    "userId": "user-008",
    "items": [
      {
        "productId": "prod-109",
        "quantity": 2,
        "unitPrice": 360000
      },
      {
        "productId": "prod-179",
        "quantity": 1,
        "unitPrice": 95000
      }
    ],
    "subtotal": 815000,
    "deliveryFee": 0,
    "total": 815000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Yaoundé, Cameroun",
    "createdAt": "2026-11-16"
  },
  {
    "id": "order-048",
    "reference": "ES-2026-0048",
    "userId": "user-003",
    "items": [
      {
        "productId": "prod-056",
        "quantity": 1,
        "unitPrice": 780000
      },
      {
        "productId": "prod-015",
        "quantity": 2,
        "unitPrice": 185000
      }
    ],
    "subtotal": 1150000,
    "deliveryFee": 0,
    "total": 1150000,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Bastos, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-17"
  },
  {
    "id": "order-049",
    "reference": "ES-2026-0049",
    "userId": "user-018",
    "items": [
      {
        "productId": "prod-150",
        "quantity": 2,
        "unitPrice": 28000
      }
    ],
    "subtotal": 56000,
    "deliveryFee": 2500,
    "total": 58500,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Makepe, Douala, Cameroun",
    "createdAt": "2026-11-18"
  },
  {
    "id": "order-050",
    "reference": "ES-2026-0050",
    "userId": "user-021",
    "items": [
      {
        "productId": "prod-041",
        "quantity": 1,
        "unitPrice": 620000
      },
      {
        "productId": "prod-015",
        "quantity": 1,
        "unitPrice": 185000
      },
      {
        "productId": "prod-131",
        "quantity": 1,
        "unitPrice": 390000
      }
    ],
    "subtotal": 1195000,
    "deliveryFee": 0,
    "total": 1195000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Centre-ville, Yaoundé, Cameroun",
    "createdAt": "2026-11-19"
  },
  {
    "id": "order-051",
    "reference": "ES-2026-0051",
    "userId": "user-014",
    "items": [
      {
        "productId": "prod-173",
        "quantity": 1,
        "unitPrice": 18000
      }
    ],
    "subtotal": 18000,
    "deliveryFee": 2500,
    "total": 20500,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-20"
  },
  {
    "id": "order-052",
    "reference": "ES-2026-0052",
    "userId": "user-020",
    "items": [
      {
        "productId": "prod-146",
        "quantity": 1,
        "unitPrice": 145000
      }
    ],
    "subtotal": 145000,
    "deliveryFee": 2500,
    "total": 147500,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Douala, Cameroun",
    "createdAt": "2026-11-21"
  },
  {
    "id": "order-053",
    "reference": "ES-2026-0053",
    "userId": "user-008",
    "items": [
      {
        "productId": "prod-011",
        "quantity": 2,
        "unitPrice": 155000
      },
      {
        "productId": "prod-159",
        "quantity": 2,
        "unitPrice": 85000
      },
      {
        "productId": "prod-021",
        "quantity": 2,
        "unitPrice": 280000
      }
    ],
    "subtotal": 1040000,
    "deliveryFee": 0,
    "total": 1040000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Yaoundé, Cameroun",
    "createdAt": "2026-11-22"
  },
  {
    "id": "order-054",
    "reference": "ES-2026-0054",
    "userId": "user-016",
    "items": [
      {
        "productId": "prod-081",
        "quantity": 2,
        "unitPrice": 15000
      },
      {
        "productId": "prod-062",
        "quantity": 1,
        "unitPrice": 30000
      },
      {
        "productId": "prod-068",
        "quantity": 2,
        "unitPrice": 25000
      }
    ],
    "subtotal": 110000,
    "deliveryFee": 2500,
    "total": 112500,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Makepe, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-23"
  },
  {
    "id": "order-055",
    "reference": "ES-2026-0055",
    "userId": "user-004",
    "items": [
      {
        "productId": "prod-019",
        "quantity": 2,
        "unitPrice": 125000
      },
      {
        "productId": "prod-003",
        "quantity": 1,
        "unitPrice": 125000
      }
    ],
    "subtotal": 375000,
    "deliveryFee": 0,
    "total": 375000,
    "status": "pending",
    "paymentMethod": "cash",
    "paymentStatus": "pending",
    "shippingAddress": "Centre-ville, Douala, Cameroun",
    "createdAt": "2026-11-24"
  },
  {
    "id": "order-056",
    "reference": "ES-2026-0056",
    "userId": "user-009",
    "items": [
      {
        "productId": "prod-055",
        "quantity": 1,
        "unitPrice": 460000
      },
      {
        "productId": "prod-130",
        "quantity": 2,
        "unitPrice": 850000
      },
      {
        "productId": "prod-068",
        "quantity": 1,
        "unitPrice": 25000
      }
    ],
    "subtotal": 2185000,
    "deliveryFee": 0,
    "total": 2185000,
    "status": "confirmed",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Bonamoussadi, Yaoundé, Cameroun",
    "createdAt": "2026-11-25"
  },
  {
    "id": "order-057",
    "reference": "ES-2026-0057",
    "userId": "user-021",
    "items": [
      {
        "productId": "prod-073",
        "quantity": 2,
        "unitPrice": 75000
      },
      {
        "productId": "prod-041",
        "quantity": 2,
        "unitPrice": 620000
      }
    ],
    "subtotal": 1390000,
    "deliveryFee": 0,
    "total": 1390000,
    "status": "processing",
    "paymentMethod": "card",
    "paymentStatus": "paid",
    "shippingAddress": "Akwa, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-26"
  },
  {
    "id": "order-058",
    "reference": "ES-2026-0058",
    "userId": "user-010",
    "items": [
      {
        "productId": "prod-136",
        "quantity": 2,
        "unitPrice": 55000
      },
      {
        "productId": "prod-003",
        "quantity": 1,
        "unitPrice": 125000
      },
      {
        "productId": "prod-171",
        "quantity": 1,
        "unitPrice": 55000
      }
    ],
    "subtotal": 290000,
    "deliveryFee": 0,
    "total": 290000,
    "status": "shipped",
    "paymentMethod": "cash",
    "paymentStatus": "paid",
    "shippingAddress": "Bastos, Douala, Cameroun",
    "createdAt": "2026-11-27"
  },
  {
    "id": "order-059",
    "reference": "ES-2026-0059",
    "userId": "user-010",
    "items": [
      {
        "productId": "prod-028",
        "quantity": 1,
        "unitPrice": 295000
      }
    ],
    "subtotal": 295000,
    "deliveryFee": 0,
    "total": 295000,
    "status": "delivered",
    "paymentMethod": "mobile_money",
    "paymentStatus": "paid",
    "shippingAddress": "Makepe, Yaoundé, Cameroun",
    "createdAt": "2026-11-28"
  },
  {
    "id": "order-060",
    "reference": "ES-2026-0060",
    "userId": "user-023",
    "items": [
      {
        "productId": "prod-155",
        "quantity": 2,
        "unitPrice": 390000
      },
      {
        "productId": "prod-054",
        "quantity": 1,
        "unitPrice": 330000
      }
    ],
    "subtotal": 1110000,
    "deliveryFee": 0,
    "total": 1110000,
    "status": "cancelled",
    "paymentMethod": "card",
    "paymentStatus": "pending",
    "shippingAddress": "Centre-ville, Ngaoundéré, Cameroun",
    "createdAt": "2026-11-29"
  }
];
