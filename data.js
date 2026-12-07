// Auto-synced fallback for file:/// mode. Primary source: data.json
window.PETIT_PLANET_DATA = {
  "meta": {
    "game": "Petit Planet",
    "version": "1.6 (Smart Finder & Cỡ Bóng Cá)",
    "source": "petitplanetwiki.net",
    "lastUpdated": "2026-12-05",
    "note": "Dữ liệu đầy đủ 13 loài hoa & cây đột biến đối chiếu trực tiếp từ petitplanetwiki.net/crops/."
  },
  "mechanics": [
    {
      "id": "same-species",
      "tag": "Lai Hoa",
      "title": "Chỉ lai được trong cùng một loài hoa",
      "desc": "Chỉ các bông hoa CÙNG LOÀI đặt gần nhau (kề cạnh hoặc chéo góc) mới có thể thụ phấn chéo (VD: Hướng dương + Hướng dương). Trồng khác loài cạnh nhau sẽ không ra hoa lai."
    },
    {
      "id": "checkerboard",
      "tag": "Lai Hoa",
      "title": "Xếp xen kẽ (Checkerboard) để tránh nhân bản nhầm",
      "desc": "Game tính tất cả 8 ô xung quanh một ô đất trống (bao gồm cả 4 ô chéo). Xếp xen kẽ giúp mọi ô trống đều chạm cả 2 màu bố mẹ, tránh trường hợp ô trống chỉ chạm 1 cây khiến cây tự nhân bản (cloning)."
    },
    {
      "id": "daily-cap",
      "tag": "Lai Hoa",
      "title": "Giới hạn khoảng 10 hoa mới / ngày / hành tinh",
      "desc": "Mỗi hành tinh chỉ mọc tối đa khoảng 10 bông hoa mới sau mỗi lần reset ngày. Đừng tưới quá nhiều hoa thường cùng lúc kẻo ăn hết lượt mọc của các cặp hoa hiếm."
    },
    {
      "id": "coop-water",
      "tag": "Lai Hoa",
      "title": "Tưới nước mỗi ngày & nhờ bạn bè tưới hộ",
      "desc": "Phải tưới nước cho hoa bố mẹ hàng ngày (hoặc nhờ thời tiết mưa/tuyết). Mời bạn bè hoặc hàng xóm sang hành tinh tưới hộ sẽ tăng mạnh tỷ lệ đột biến ra màu Rare/Stellar."
    },
    {
      "id": "plant-vs-pick",
      "tag": "Lai Hoa",
      "title": "Phân biệt cây có chữ Plant và hoa đã hái",
      "desc": "Dùng Xẻng (Shovel) đào cả bụi có chữ Plant mới đem đi trồng lại để lai tiếp được. Hoa hái rời chỉ dùng làm thuốc nhuộm tóc tại Spellbound Salon, tặng quà hoặc chế đồ."
    },
    {
      "id": "crop-precision",
      "tag": "Nông Sản",
      "title": "Giữ nút thao tác để gieo hạt và tưới hàng loạt",
      "desc": "Trong chế độ Precision Farming, bạn có thể nhấn giữ nút hành động và di chuyển để gieo hạt, tưới nước hoặc bón phân liên tục qua nhiều ô đất mà không cần bấm từng ô."
    },
    {
      "id": "crop-shovel",
      "tag": "Nông Sản",
      "title": "Dùng Xẻng dời cây Plump/Strange, không thu hoạch nhầm",
      "desc": "Khi đã mọc ra cây Plump hoặc Strange, tuyệt đối không bấm thu hoạch thành nguyên liệu rời nếu muốn ghép Dreamcrown. Hãy dùng Xẻng đào nguyên gốc để di chuyển vào khối 2x2."
    },
    {
      "id": "luca-arbor",
      "tag": "Tiến Trình",
      "title": "Mẹo cày cấp Luca Arbor nhanh trong ngày đầu",
      "desc": "Thay vì cố cày max cấp một thành tựu, hãy làm mốc cấp 1 của thật nhiều thành tựu dễ (nhổ cỏ, chặt gỗ, bắt bọ, câu cá) để gom Luca nhanh, sớm đạt mốc mở hệ thống thời tiết và mở rộng đất."
    },
    {
      "id": "greenmarket",
      "tag": "Kinh Tế",
      "title": "Kiểm tra bảng giá Greenmarket trước khi bán nông sản",
      "desc": "Giá thu mua tại Greenmarket của Glenn thay đổi mỗi ngày (thường có thưởng độ tươi cho nông sản mới thu hoạch). Có thể sang hành tinh của bạn bè để tìm bảng giá cao hơn trước khi xả kho."
    },
    {
      "id": "stardash",
      "tag": "Kinh Tế",
      "title": "Ưu tiên trả đơn StarDash và không tiêu Dough sớm",
      "desc": "Hoàn thành đơn đặt hàng StarDash của hàng xóm giúp kiếm Dough ổn định và tăng điểm thân thiết. Thời gian đầu nên ưu tiên giữ Dough để nâng cấp nhà và mở rộng ô đất trước khi mua đồ trang trí."
    },
    {
      "id": "starsea",
      "tag": "Khám Phá",
      "title": "Dùng hết lượt Star Anchor mỗi ngày đi Starsea",
      "desc": "Mua Star Anchor tại Loomix Mart (bằng Footprints) để chèo thuyền khám phá các tiểu đảo (Islets). Đây là nguồn chính để tìm hạt giống/bụi hoa mới (Bellflower, Violet, Agapanthus, Moss Rose...) và vật phẩm hiếm."
    },
    {
      "id": "neighbors",
      "tag": "Hàng Xóm",
      "title": "Trò chuyện & tặng quà hàng xóm mỗi ngày",
      "desc": "Tăng cấp thân thiết với các Fuzzy Neighbors giúp mở khóa thêm công thức nấu ăn, bộ nội thất độc quyền, hạt giống mới và các mốc nhiệm vụ phát triển hành tinh."
    }
  ],
  "flowers": [
    {
      "id": "sunflower",
      "name": "Sunflower",
      "viName": "Hướng Dương",
      "galaxy": "Taffeh",
      "colors": {
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true,
          "price": 5,
          "img": "assets/crops/yellow-sunflower.webp"
        },
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true,
          "price": 5,
          "img": "assets/crops/red-sunflower.webp"
        },
        "green": {
          "name": "Green",
          "viName": "Xanh Lá",
          "hex": "#22c55e",
          "base": true,
          "price": 5,
          "img": "assets/crops/green-sunflower.webp"
        },
        "tangerine": {
          "name": "Tangerine",
          "viName": "Cam Quýt",
          "hex": "#f97316",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/tangerine-sunflower.webp"
        },
        "cream": {
          "name": "Cream",
          "viName": "Kem",
          "hex": "#fef3c7",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/cream-sunflower.webp"
        },
        "pastel_pink": {
          "name": "Pastel Pink",
          "viName": "Hồng Pastel",
          "hex": "#f9a8d4",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/pastel-pink-sunflower.webp"
        }
      },
      "recipes": [
        {
          "result": "tangerine",
          "parents": [
            [
              "red",
              "yellow"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "cream",
          "parents": [
            [
              "green",
              "green"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "pastel_pink",
          "parents": [
            [
              "tangerine",
              "cream"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "lily",
      "name": "Lily",
      "viName": "Hoa Loa Kèn (Lily)",
      "galaxy": "Hexia",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-lily.webp"
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true,
          "price": 5,
          "img": "assets/crops/yellow-lily.webp"
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true,
          "price": 5,
          "img": "assets/crops/teal-lily.webp"
        },
        "golden_yellow": {
          "name": "Golden Yellow",
          "viName": "Vàng Kim",
          "hex": "#eab308",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/golden-yellow-lily.webp"
        },
        "mauve": {
          "name": "Mauve",
          "viName": "Tím Hoa Cà",
          "hex": "#c084fc",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/mauve-lily.webp"
        },
        "black_velvet": {
          "name": "Black Velvet",
          "viName": "Nhung Đen",
          "hex": "#334155",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/black-velvet-lily.webp"
        }
      },
      "recipes": [
        {
          "result": "golden_yellow",
          "parents": [
            [
              "white",
              "yellow"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "mauve",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "mauve",
              "mauve"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "king_protea",
      "name": "King Protea",
      "viName": "Hoàng Đế (King Protea)",
      "galaxy": "Taffeh",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-king-protea.webp"
        },
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true,
          "price": 5,
          "img": "assets/crops/red-king-protea.webp"
        },
        "purple": {
          "name": "Purple",
          "viName": "Tím",
          "hex": "#9333ea",
          "base": true,
          "price": 5,
          "img": "assets/crops/purple-king-protea.webp"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/blush-king-protea.webp"
        },
        "russet": {
          "name": "Russet",
          "viName": "Nâu Đỏ",
          "hex": "#9a3412",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/russet-king-protea.webp"
        },
        "sunset": {
          "name": "Sunset",
          "viName": "Hoàng Hôn",
          "hex": "#fb7185",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/sunset-king-protea.webp"
        }
      },
      "recipes": [
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "purple"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "russet",
          "parents": [
            [
              "red",
              "red"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "sunset",
          "parents": [
            [
              "russet",
              "russet"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "mooncycle_rose",
      "name": "Mooncycle Rose",
      "viName": "Hoa Hồng Mooncycle",
      "galaxy": "Hexia",
      "colors": {
        "pink": {
          "name": "Pink",
          "viName": "Hồng",
          "hex": "#f472b6",
          "base": true,
          "price": 5,
          "img": "assets/crops/pink-mooncycle-rose.webp"
        },
        "blue": {
          "name": "Blue",
          "viName": "Xanh Dương",
          "hex": "#3b82f6",
          "base": true,
          "price": 5,
          "img": "assets/crops/blue-mooncycle-rose.webp"
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true,
          "price": 5,
          "img": "assets/crops/teal-mooncycle-rose.webp"
        },
        "mauve": {
          "name": "Mauve",
          "viName": "Tím Hoa Cà",
          "hex": "#c084fc",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/mauve-mooncycle-rose.webp"
        },
        "cream": {
          "name": "Cream",
          "viName": "Kem",
          "hex": "#fef3c7",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/cream-mooncycle-rose.webp"
        },
        "black_velvet": {
          "name": "Black Velvet",
          "viName": "Nhung Đen",
          "hex": "#334155",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/black-velvet-mooncycle-rose.webp"
        }
      },
      "recipes": [
        {
          "result": "mauve",
          "parents": [
            [
              "pink",
              "blue"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "cream",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "mauve",
              "mauve"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "daisy",
      "name": "Daisy",
      "viName": "Hoa Cúc (Daisy)",
      "galaxy": "Hexia",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-daisy.webp"
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true,
          "price": 5,
          "img": "assets/crops/yellow-daisy.webp"
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true,
          "price": 5,
          "img": "assets/crops/teal-daisy.webp"
        },
        "champagne": {
          "name": "Champagne",
          "viName": "Vàng Sâm Panh",
          "hex": "#fde68a",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/champagne-daisy.webp"
        },
        "lime": {
          "name": "Lime",
          "viName": "Xanh Chanh",
          "hex": "#84cc16",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/lime-daisy.webp"
        },
        "violet": {
          "name": "Violet",
          "viName": "Tím Violet",
          "hex": "#8b5cf6",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/violet-daisy.webp"
        }
      },
      "recipes": [
        {
          "result": "champagne",
          "parents": [
            [
              "white",
              "yellow"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "lime",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "violet",
          "parents": [
            [
              "champagne",
              "lime"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "amaryllis",
      "name": "Amaryllis",
      "viName": "Hoa Loa Kèn Đỏ (Amaryllis)",
      "galaxy": "Taffeh",
      "colors": {
        "orange": {
          "name": "Orange",
          "viName": "Cam",
          "hex": "#fb923c",
          "base": true,
          "price": 5,
          "img": "assets/crops/orange-amaryllis.webp"
        },
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true,
          "price": 5,
          "img": "assets/crops/red-amaryllis.webp"
        },
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-amaryllis.webp"
        },
        "canary": {
          "name": "Canary",
          "viName": "Vàng Hoàng Yến",
          "hex": "#fde047",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/canary-amaryllis.webp"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/blush-amaryllis.webp"
        },
        "lime": {
          "name": "Lime",
          "viName": "Xanh Chanh",
          "hex": "#84cc16",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/lime-amaryllis.webp"
        }
      },
      "recipes": [
        {
          "result": "canary",
          "parents": [
            [
              "orange",
              "orange"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "red"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "lime",
          "parents": [
            [
              "canary",
              "canary"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "canna",
      "name": "Canna",
      "viName": "Hoa Chuối Cảnh (Canna)",
      "galaxy": "Taffeh",
      "colors": {
        "orange": {
          "name": "Orange",
          "viName": "Cam",
          "hex": "#fb923c",
          "base": true,
          "price": 5,
          "img": "assets/crops/orange-canna.webp"
        },
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true,
          "price": 5,
          "img": "assets/crops/red-canna.webp"
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true,
          "price": 5,
          "img": "assets/crops/yellow-canna.webp"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/blush-canna.webp"
        },
        "saffron": {
          "name": "Saffron",
          "viName": "Nghệ Tây",
          "hex": "#f59e0b",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/saffron-canna.webp"
        },
        "jade_gold": {
          "name": "Jade Gold",
          "viName": "Ngọc Ánh Kim",
          "hex": "#eab308",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/jade-gold-canna.webp"
        },
        "champagne": {
          "name": "Champagne",
          "viName": "Vàng Sâm Panh",
          "hex": "#fde68a",
          "base": false,
          "tier": "Stellar",
          "price": 30,
          "img": "assets/crops/champagne-canna.webp",
          "note": "Wiki ghi Pending; PetitPlanetDex ghi Jade Gold + Blush."
        }
      },
      "recipes": [
        {
          "result": "blush",
          "parents": [
            [
              "orange",
              "red"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "saffron",
          "parents": [
            [
              "yellow",
              "yellow"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "jade_gold",
          "parents": [
            [
              "saffron",
              "saffron"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "champagne",
          "parents": [
            [
              "jade_gold",
              "blush"
            ]
          ],
          "status": "pending",
          "note": "Wiki ghi Pending; PetitPlanetDex ghi Jade Gold + Blush (chưa xác nhận 100%)."
        }
      ]
    },
    {
      "id": "bellflower",
      "name": "Bellflower",
      "viName": "Hoa Chuông (Bellflower)",
      "galaxy": "Islets",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-bellflower.webp"
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true,
          "price": 5,
          "img": "assets/crops/teal-bellflower.webp"
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true,
          "price": 5,
          "img": "assets/crops/yellow-bellflower.webp"
        },
        "sky_blue": {
          "name": "Sky Blue",
          "viName": "Xanh Da Trời",
          "hex": "#38bdf8",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/sky-blue-bellflower.webp"
        },
        "rose_pink": {
          "name": "Rose Pink",
          "viName": "Hồng Hoa Hồng",
          "hex": "#f472b6",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/rose-pink-bellflower.webp"
        },
        "coral": {
          "name": "Coral",
          "viName": "San Hô",
          "hex": "#fb7185",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/coral-bellflower.webp"
        },
        "starlace": {
          "name": "Starlace",
          "viName": "Starlace (Ánh Sao)",
          "hex": "#e0e7ff",
          "base": false,
          "tier": "Stellar",
          "price": 30,
          "img": "assets/crops/starlace-bellflower.webp"
        }
      },
      "recipes": [
        {
          "result": "sky_blue",
          "parents": [
            [
              "yellow",
              "teal"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "rose_pink",
          "parents": [
            [
              "white",
              "white"
            ],
            [
              "yellow",
              "coral"
            ]
          ],
          "status": "pending",
          "note": "Wiki ghi White + White; Dex ghi Yellow + Coral (2 nguồn đảo Coral & Rose Pink)."
        },
        {
          "result": "coral",
          "parents": [
            [
              "yellow",
              "rose_pink"
            ],
            [
              "white",
              "white"
            ]
          ],
          "status": "pending",
          "note": "Wiki ghi Yellow + Rose Pink; Dex ghi White + White (2 nguồn đảo Coral & Rose Pink)."
        },
        {
          "result": "starlace",
          "parents": [
            [
              "sky_blue",
              "coral"
            ],
            [
              "sky_blue",
              "rose_pink"
            ]
          ],
          "status": "pending",
          "note": "Wiki ghi Sky Blue + Coral; Dex ghi Sky Blue + Rose Pink."
        }
      ]
    },
    {
      "id": "violet",
      "name": "Violet",
      "viName": "Hoa Violet",
      "galaxy": "Islets",
      "colors": {
        "violet": {
          "name": "Violet",
          "viName": "Tím",
          "hex": "#8b5cf6",
          "base": true,
          "price": 5,
          "img": "assets/crops/violet.webp"
        },
        "pink": {
          "name": "Pink",
          "viName": "Hồng",
          "hex": "#f472b6",
          "base": true,
          "price": 5,
          "img": "assets/crops/pink-violet.webp"
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true,
          "price": 5,
          "img": "assets/crops/teal-violet.webp"
        },
        "fuchsia": {
          "name": "Fuchsia",
          "viName": "Hồng Cánh Sen",
          "hex": "#d946ef",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/fuchsia-violet.webp"
        },
        "primrose": {
          "name": "Primrose",
          "viName": "Vàng Anh Thảo",
          "hex": "#fde047",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/primrose-violet.webp"
        },
        "twilight": {
          "name": "Twilight",
          "viName": "Chạng Vạng",
          "hex": "#6366f1",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/twilight-violet.webp"
        },
        "black_velvet": {
          "name": "Black Velvet",
          "viName": "Nhung Đen",
          "hex": "#334155",
          "base": false,
          "tier": "Stellar",
          "price": 30,
          "img": "assets/crops/black-velvet-violet.webp"
        },
        "nightstar": {
          "name": "Nightstar",
          "viName": "Nightstar (Sao Đêm)",
          "hex": "#312e81",
          "base": false,
          "tier": "Stellar",
          "price": 30,
          "img": "assets/crops/nightstar-violet.webp"
        }
      },
      "recipes": [
        {
          "result": "fuchsia",
          "parents": [
            [
              "violet",
              "pink"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "primrose",
          "parents": [
            [
              "pink",
              "teal"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "twilight",
          "parents": [
            [
              "violet",
              "fuchsia"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "twilight",
              "twilight"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "nightstar",
          "parents": [
            [
              "twilight",
              "primrose"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "agapanthus",
      "name": "Agapanthus",
      "viName": "Hoa Thanh Anh (Agapanthus)",
      "galaxy": "Islets",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-agapanthus.webp"
        },
        "blue": {
          "name": "Blue",
          "viName": "Xanh Dương",
          "hex": "#3b82f6",
          "base": true,
          "price": 5,
          "img": "assets/crops/blue-agapanthus.webp"
        },
        "purple": {
          "name": "Purple",
          "viName": "Tím",
          "hex": "#9333ea",
          "base": true,
          "price": 5,
          "img": "assets/crops/purple-agapanthus.webp"
        },
        "blue_and_white": {
          "name": "Blue and White",
          "viName": "Xanh Trắng",
          "hex": "#93c5fd",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/blue-and-white-agapanthus.webp"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/blush-agapanthus.webp"
        },
        "baby_blue": {
          "name": "Baby Blue",
          "viName": "Xanh Phớt",
          "hex": "#7dd3fc",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/baby-blue-agapanthus.webp"
        },
        "black_velvet": {
          "name": "Black Velvet",
          "viName": "Nhung Đen",
          "hex": "#334155",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/black-velvet-agapanthus.webp"
        }
      },
      "recipes": [
        {
          "result": "blue_and_white",
          "parents": [
            [
              "white",
              "blue"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "purple"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "baby_blue",
          "parents": [
            [
              "white",
              "blue_and_white"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "purple",
              "blush"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "dwarf_dahlia",
      "name": "Dwarf Dahlia",
      "viName": "Thược Dược Lùn (Dwarf Dahlia)",
      "galaxy": "Islets",
      "colors": {
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true,
          "price": 5,
          "img": "assets/crops/yellow-dwarf-dahlia.webp"
        },
        "orange": {
          "name": "Orange",
          "viName": "Cam",
          "hex": "#fb923c",
          "base": true,
          "price": 5,
          "img": "assets/crops/orange-dwarf-dahlia.webp"
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true,
          "price": 5,
          "img": "assets/crops/teal-dwarf-dahlia.webp"
        },
        "cream": {
          "name": "Cream",
          "viName": "Kem",
          "hex": "#fef3c7",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/cream-dwarf-dahlia.webp"
        },
        "pastel_pink": {
          "name": "Pastel Pink",
          "viName": "Hồng Pastel",
          "hex": "#f9a8d4",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/pastel-pink-dwarf-dahlia.webp"
        },
        "amethyst": {
          "name": "Amethyst",
          "viName": "Tím Thạch Anh",
          "hex": "#a855f7",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/amethyst-dwarf-dahlia.webp"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/blush-dwarf-dahlia.webp"
        }
      },
      "recipes": [
        {
          "result": "cream",
          "parents": [
            [
              "yellow",
              "teal"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "pastel_pink",
          "parents": [
            [
              "yellow",
              "orange"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "amethyst",
          "parents": [
            [
              "pastel_pink",
              "pastel_pink"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "blush",
          "parents": [
            [
              "cream",
              "pastel_pink"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "moss_rose",
      "name": "Moss Rose",
      "viName": "Hoa Mười Giờ (Moss Rose)",
      "galaxy": "Islets",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-moss-rose.webp"
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true,
          "price": 5,
          "img": "assets/crops/yellow-moss-rose.webp"
        },
        "purple": {
          "name": "Purple",
          "viName": "Tím",
          "hex": "#9333ea",
          "base": true,
          "price": 5,
          "img": "assets/crops/purple-moss-rose.webp"
        },
        "fuchsia": {
          "name": "Fuchsia",
          "viName": "Hồng Cánh Sen",
          "hex": "#d946ef",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/fuchsia-moss-rose.webp"
        },
        "tangerine": {
          "name": "Tangerine",
          "viName": "Cam Quýt",
          "hex": "#f97316",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/tangerine-moss-rose.webp"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/blush-moss-rose.webp"
        },
        "pink_sunset": {
          "name": "Pink Sunset",
          "viName": "Hoàng Hôn Hồng",
          "hex": "#f43f5e",
          "base": false,
          "tier": "Stellar",
          "price": 30,
          "img": "assets/crops/pink-sunset-moss-rose.webp"
        },
        "sunset": {
          "name": "Sunset",
          "viName": "Hoàng Hôn",
          "hex": "#fb7185",
          "base": false,
          "tier": "Stellar",
          "price": 30,
          "img": "assets/crops/sunset-moss-rose.webp"
        }
      },
      "recipes": [
        {
          "result": "fuchsia",
          "parents": [
            [
              "white",
              "purple"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "tangerine",
          "parents": [
            [
              "yellow",
              "purple"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "fuchsia"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "pink_sunset",
          "parents": [
            [
              "blush",
              "blush"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "sunset",
          "parents": [
            [
              "yellow",
              "blush"
            ]
          ],
          "status": "verified"
        }
      ]
    },
    {
      "id": "winter_adonis",
      "name": "Winter Adonis",
      "viName": "Phúc Thọ (Winter Adonis)",
      "galaxy": "Islets",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true,
          "price": 5,
          "img": "assets/crops/white-winter-adonis.webp"
        },
        "orange": {
          "name": "Orange",
          "viName": "Cam",
          "hex": "#fb923c",
          "base": true,
          "price": 5,
          "img": "assets/crops/orange-winter-adonis.webp"
        },
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true,
          "price": 5,
          "img": "assets/crops/red-winter-adonis.webp"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/blush-winter-adonis.webp"
        },
        "cream": {
          "name": "Cream",
          "viName": "Kem",
          "hex": "#fef3c7",
          "base": false,
          "tier": "Uncommon",
          "price": 10,
          "img": "assets/crops/cream-winter-adonis.webp"
        },
        "sky_blue": {
          "name": "Sky Blue",
          "viName": "Xanh Da Trời",
          "hex": "#38bdf8",
          "base": false,
          "tier": "Rare",
          "price": 20,
          "img": "assets/crops/sky-blue-winter-adonis.webp"
        },
        "frostwhite": {
          "name": "Frostwhite",
          "viName": "Băng Tuyết",
          "hex": "#e0f2fe",
          "base": false,
          "tier": "Stellar",
          "price": 30,
          "img": "assets/crops/frostwhite-winter-adonis.webp"
        }
      },
      "recipes": [
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "red"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "cream",
          "parents": [
            [
              "white",
              "orange"
            ]
          ],
          "status": "verified"
        },
        {
          "result": "sky_blue",
          "parents": [
            [
              "white",
              "cream"
            ]
          ],
          "status": "pending",
          "note": "Wiki ghi White + Cream; Dex chưa có dữ liệu cặp bố mẹ."
        },
        {
          "result": "frostwhite",
          "parents": [
            [
              "white",
              "sky_blue"
            ]
          ],
          "status": "verified"
        }
      ]
    }
  ],
  "crops": [
    {
      "id": "plump",
      "name": "Plump Crop (Nông sản Mập/Khổng lồ)",
      "badge": "Bước 1",
      "color": "#38bdf8",
      "img": "assets/crops/plump-tomato.webp",
      "layoutDesc": "Trồng CÙNG 1 LOẠI CÂY thành khối sát nhau (khối 2×2 hoặc 2×3).",
      "fertilizer": "Bón phân Quality / QualityPro Fertilizer để tăng tỷ lệ đột biến.",
      "grid": [
        [
          "Cây A",
          "Cây A",
          "Cây A"
        ],
        [
          "Cây A",
          "Cây A",
          "Cây A"
        ]
      ],
      "tip": "Không thu hoạch thành nguyên liệu rời nếu muốn dùng làm Dreamcrown! Dùng Xẻng (Shovel) đào nguyên cây Plump lên."
    },
    {
      "id": "strange",
      "name": "Strange Crop (Nông sản Kỳ Dị)",
      "badge": "Bước 2",
      "color": "#c084fc",
      "img": "assets/crops/strange-tomato.webp",
      "layoutDesc": "Trồng cây mục tiêu NẰM CẠNH một loại cây KHÁC HOÀN TOÀN (VD: Cà chua đặt cạnh Cà rốt hoặc Ớt).",
      "fertilizer": "Bón phân Quality Fertilizer vào ô của cây mục tiêu.",
      "grid": [
        [
          "Cà Chua",
          "Cà Rốt",
          "Cà Chua"
        ],
        [
          "Cà Rốt",
          "Cà Chua",
          "Cà Rốt"
        ]
      ],
      "tip": "Đợi qua các chu kỳ sinh trưởng cho tới khi xuất hiện biến thể Strange. Dùng Xẻng giữ nguyên gốc cây."
    },
    {
      "id": "dreamcrown",
      "name": "Dreamcrown Crop (Vương Miện Giấc Mơ)",
      "badge": "Cấp Tối Thượng",
      "color": "#facc15",
      "img": "assets/crops/dreamcrown-tomato.webp",
      "layoutDesc": "Ghép 1 cây Plump + 1 cây Strange (cùng loại cây) đứng CẠNH NHAU (ngang hoặc dọc, KHÔNG chéo), rồi trồng thêm 2 hạt giống thường cùng loại thành hình vuông 2×2.",
      "fertilizer": "Bón Quality / QualityPro Fertilizer cho 2 hạt giống thường mới trồng và tưới nước đầy đủ.",
      "grid": [
        [
          "Plump",
          "Hạt thường"
        ],
        [
          "Strange",
          "Hạt thường"
        ]
      ],
      "tip": "Nếu reset ngày không ra Dreamcrown, CHỈ thu hoạch 2 cây thường rồi trồng lại 2 hạt thường + bón phân tiếp. Giữ nguyên cây Plump và Strange tại chỗ!"
    }
  ],
  "cropList": [
    {
      "id": "tomato",
      "name": "Tomato",
      "viName": "Cà Chua",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/tomato.webp",
        "plump": "assets/crops/plump-tomato.webp",
        "strange": "assets/crops/strange-tomato.webp",
        "dreamcrown": "assets/crops/dreamcrown-tomato.webp"
      }
    },
    {
      "id": "carrot",
      "name": "Carrot",
      "viName": "Cà Rốt",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/carrot.webp",
        "plump": "assets/crops/plump-carrot.webp",
        "strange": "assets/crops/strange-carrot.webp",
        "dreamcrown": "assets/crops/dreamcrown-carrot.webp"
      }
    },
    {
      "id": "cabbage",
      "name": "Cabbage",
      "viName": "Bắp Cải",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/cabbage.webp",
        "plump": "assets/crops/plump-cabbage.webp",
        "strange": "assets/crops/strange-cabbage.webp",
        "dreamcrown": "assets/crops/dreamcrown-cabbage.webp"
      }
    },
    {
      "id": "cucumber",
      "name": "Cucumber",
      "viName": "Dưa Chuột",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/cucumber.webp",
        "plump": "assets/crops/plump-cucumber.webp",
        "strange": "assets/crops/strange-cucumber.webp",
        "dreamcrown": "assets/crops/dreamcrown-cucumber.webp"
      }
    },
    {
      "id": "eggplant",
      "name": "Eggplant",
      "viName": "Cà Tím",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/eggplant.webp",
        "plump": "assets/crops/plump-eggplant.webp",
        "strange": "assets/crops/strange-eggplant.webp",
        "dreamcrown": "assets/crops/dreamcrown-eggplant.webp"
      }
    },
    {
      "id": "garlic",
      "name": "Garlic",
      "viName": "Tỏi",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/garlic.webp",
        "plump": "assets/crops/plump-garlic.webp",
        "strange": "assets/crops/strange-garlic.webp",
        "dreamcrown": "assets/crops/dreamcrown-garlic.webp"
      }
    },
    {
      "id": "pepper",
      "name": "Pepper",
      "viName": "Ớt Chuông",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/pepper.webp",
        "plump": "assets/crops/plump-pepper.webp",
        "strange": "assets/crops/strange-pepper.webp",
        "dreamcrown": "assets/crops/dreamcrown-pepper.webp"
      }
    },
    {
      "id": "potato",
      "name": "Potato",
      "viName": "Khoai Tây",
      "category": "vegetable",
      "catVi": "Rau Củ",
      "imgs": {
        "normal": "assets/crops/potato.webp",
        "plump": "assets/crops/plump-potato.webp",
        "strange": "assets/crops/strange-potato.webp",
        "dreamcrown": "assets/crops/dreamcrown-potato.webp"
      }
    },
    {
      "id": "blueberry",
      "name": "Blueberry",
      "viName": "Việt Quất",
      "category": "fruit",
      "catVi": "Trái Cây",
      "imgs": {
        "normal": "assets/crops/blueberry.webp",
        "plump": "assets/crops/plump-blueberry.webp",
        "strange": "assets/crops/strange-blueberry.webp",
        "dreamcrown": "assets/crops/dreamcrown-blueberry.webp"
      }
    },
    {
      "id": "strawberry",
      "name": "Strawberry",
      "viName": "Dâu Tây",
      "category": "fruit",
      "catVi": "Trái Cây",
      "imgs": {
        "normal": "assets/crops/strawberry.webp",
        "plump": "assets/crops/plump-strawberry.webp",
        "strange": "assets/crops/strange-strawberry.webp",
        "dreamcrown": "assets/crops/dreamcrown-strawberry.webp"
      }
    },
    {
      "id": "melon",
      "name": "Melon",
      "viName": "Dưa Lưới",
      "category": "fruit",
      "catVi": "Trái Cây",
      "imgs": {
        "normal": "assets/crops/melon.webp",
        "plump": "assets/crops/plump-melon.webp",
        "strange": "assets/crops/strange-melon.webp",
        "dreamcrown": "assets/crops/dreamcrown-melon.webp"
      }
    },
    {
      "id": "dragon-fruit",
      "name": "Dragon Fruit",
      "viName": "Thanh Long",
      "category": "fruit",
      "catVi": "Trái Cây",
      "imgs": {
        "normal": "assets/crops/dragon-fruit.webp",
        "plump": "assets/crops/plump-dragon-fruit.webp",
        "strange": "assets/crops/strange-dragon-fruit.webp",
        "dreamcrown": "assets/crops/dreamcrown-dragon-fruit.webp"
      }
    },
    {
      "id": "passion-fruit",
      "name": "Passion Fruit",
      "viName": "Chanh Dây",
      "category": "fruit",
      "catVi": "Trái Cây",
      "imgs": {
        "normal": "assets/crops/passion-fruit.webp",
        "plump": "assets/crops/plump-passion-fruit.webp",
        "strange": "assets/crops/strange-passion-fruit.webp",
        "dreamcrown": "assets/crops/dreamcrown-passion-fruit.webp"
      }
    },
    {
      "id": "pineapple",
      "name": "Pineapple",
      "viName": "Dứa (Thơm)",
      "category": "fruit",
      "catVi": "Trái Cây",
      "imgs": {
        "normal": "assets/crops/pineapple.webp",
        "plump": "assets/crops/plump-pineapple.webp",
        "strange": "assets/crops/strange-pineapple.webp",
        "dreamcrown": "assets/crops/dreamcrown-pineapple.webp"
      }
    },
    {
      "id": "rice",
      "name": "Rice",
      "viName": "Lúa Gạo",
      "category": "grain",
      "catVi": "Ngũ Cốc",
      "imgs": {
        "normal": "assets/crops/rice.webp",
        "plump": "assets/crops/plump-rice.webp",
        "strange": "assets/crops/strange-rice.webp",
        "dreamcrown": "assets/crops/dreamcrown-rice.webp"
      }
    },
    {
      "id": "wheat",
      "name": "Wheat",
      "viName": "Lúa Mì",
      "category": "grain",
      "catVi": "Ngũ Cốc",
      "imgs": {
        "normal": "assets/crops/wheat.webp",
        "plump": "assets/crops/plump-wheat.webp",
        "strange": "assets/crops/strange-wheat.webp",
        "dreamcrown": "assets/crops/dreamcrown-wheat.webp"
      }
    },
    {
      "id": "corn",
      "name": "Corn",
      "viName": "Ngô (Bắp)",
      "category": "grain",
      "catVi": "Ngũ Cốc",
      "imgs": {
        "normal": "assets/crops/corn.webp",
        "plump": "assets/crops/plump-corn.webp",
        "strange": "assets/crops/strange-corn.webp",
        "dreamcrown": "assets/crops/dreamcrown-corn.webp"
      }
    }
  ],
  "recipes": [
    {
      "name": "Aromatic Fruit Tea",
      "type": "Drink",
      "ingredients": "Fruit + Fruit",
      "station": "Cooking Pot",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/aromatic-fruit-tea.webp"
    },
    {
      "name": "Baked Rice Pudding",
      "type": "Dessert",
      "ingredients": "Rice + Milk",
      "station": "Oven",
      "strength": 35,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/baked-rice-pudding.webp"
    },
    {
      "name": "Berry Rice Delight",
      "type": "Drink",
      "ingredients": "Fruit + Grain",
      "station": "Blender",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/berry-rice-delight.webp"
    },
    {
      "name": "Blissful Floral & Fruit Tea",
      "type": "Drink",
      "ingredients": "Fruit / Flower + Flower",
      "station": "Cooking Pot",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/blissful-floral-and-fruit-tea.webp"
    },
    {
      "name": "Carrot & Meat Stew",
      "type": "Mixed · Stew",
      "ingredients": "Plump Carrot / Strange Carrot [Rare] + Meat",
      "station": "Cooking Pot",
      "strength": 50,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/carrot-and-meat-stew.webp"
    },
    {
      "name": "Catch of the Day Soup",
      "type": "Meat · Soup",
      "ingredients": "Fish + Fish",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/catch-of-the-day-soup.webp"
    },
    {
      "name": "Cloud-Froth Wheat Milk",
      "type": "Drink",
      "ingredients": "Grain [Rare] + Milk",
      "station": "Blender",
      "strength": 50,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/cloud-froth-wheat-milk.webp"
    },
    {
      "name": "Country-Style Congee",
      "type": "Veggie · Main Dish",
      "ingredients": "Vegetable + Grain",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/country-style-congee.webp"
    },
    {
      "name": "Crab & Clam Stir-Fry",
      "type": "Meat · Stir-Fry",
      "ingredients": "Crab / Hermit Crab (Type) + Shellfish",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/crab-and-clam-stir-fry.webp"
    },
    {
      "name": "Dazzling Juice",
      "type": "Drink",
      "ingredients": "Fruit + Fruit",
      "station": "Blender",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/dazzling-juice.webp"
    },
    {
      "name": "Dreamy Blend",
      "type": "Drink",
      "ingredients": "Produce / Meat (Type) [Stellar] + Produce / Meat (Type)",
      "station": "Blender",
      "strength": 100,
      "effect": "Power Spread II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-blend.webp"
    },
    {
      "name": "Dreamy Claypot Medley",
      "type": "Mixed · Stew",
      "ingredients": "Produce / Meat (Type) [Stellar] + Produce / Meat (Type)",
      "station": "Cooking Pot",
      "strength": 110,
      "effect": "Lightfoot II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-claypot-medley.webp"
    },
    {
      "name": "Dreamy Mixed Grill",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Produce / Meat (Type) [Stellar] + Produce / Meat (Type)",
      "station": "Oven",
      "strength": 110,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-mixed-grill.webp"
    },
    {
      "name": "Fish Baked Clay Pot Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Fish + Grain",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/fish-baked-clay-pot-rice.webp"
    },
    {
      "name": "Forager's Salad",
      "type": "Veggie · Main Dish",
      "ingredients": "Fruit / Flower + Mushroom",
      "station": "Cooking Pot",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/foragers-salad.webp"
    },
    {
      "name": "Four Seasons Soup",
      "type": "Veggie · Soup",
      "ingredients": "Fruit [Rare] + Vegetable",
      "station": "Cooking Pot",
      "strength": 50,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/four-seasons-soup.webp"
    },
    {
      "name": "Fruit & Veggie Juice",
      "type": "Drink",
      "ingredients": "Fruit + Vegetable",
      "station": "Blender",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/fruit-and-veggie-juice.webp"
    },
    {
      "name": "Fruit-Crusted Baked Fish",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Fruit + Saltwater Fish",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/fruit-crusted-baked-fish.webp"
    },
    {
      "name": "Fruit-Infused Fish Stew",
      "type": "Mixed · Stew",
      "ingredients": "Fruit + Fish [Rare]",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/fruit-infused-fish-stew.webp"
    },
    {
      "name": "Fruity Seafood Laksa",
      "type": "Mixed · Stir-Fry",
      "ingredients": "Fruit + Seafood",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": ""
    },
    {
      "name": "Full Sail Shrimp & Fish Soup",
      "type": "Meat · Soup",
      "ingredients": "Saltwater Fish + Shrimp",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/full-sail-shrimp-and-fish-soup.webp"
    },
    {
      "name": "Grain Porridge",
      "type": "Veggie · Main Dish",
      "ingredients": "Grain + Grain",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/grain-porridge.webp"
    },
    {
      "name": "Grilled Fish & Veggies",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Freshwater Fish + Vegetable",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/grilled-fish-and-veggies.webp"
    },
    {
      "name": "Homestyle Blend",
      "type": "Drink",
      "ingredients": "Produce / Meat (Type) + Produce / Meat (Type)",
      "station": "Blender",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/homestyle-blend.webp"
    },
    {
      "name": "Homestyle Claypot Medley",
      "type": "Mixed · Stew",
      "ingredients": "Produce / Meat (Type) + Produce / Meat (Type)",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/homestyle-claypot-medley.webp"
    },
    {
      "name": "Homestyle Mixed Grill",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Produce / Meat (Type) + Produce / Meat (Type)",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/homestyle-mixed-grill.webp"
    },
    {
      "name": "Mushroom & Fish Broth",
      "type": "Mixed · Soup",
      "ingredients": "Mushroom + Fish",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/mushroom-and-fish-broth.webp"
    },
    {
      "name": "Mushroom Soup",
      "type": "Veggie · Soup",
      "ingredients": "Mushroom + Mushroom",
      "station": "Cooking Pot",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/mushroom-soup.webp"
    },
    {
      "name": "Mushroom, Fruit & Veggie Skewers",
      "type": "Veggie · Grilled Dish",
      "ingredients": "Mushroom + Vegetable",
      "station": "Oven",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/mushroom-fruit-and-veggie-skewers.webp"
    },
    {
      "name": "Pineapple Grilled Fish Skewers",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Fish + Pineapple",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/pineapple-grilled-fish-skewers.webp"
    },
    {
      "name": "Rare Blend",
      "type": "Drink",
      "ingredients": "Produce / Meat (Type) [Rare] + Produce / Meat (Type)",
      "station": "Blender",
      "strength": 60,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/rare-blend.webp"
    },
    {
      "name": "Rare Claypot Medley",
      "type": "Mixed · Stew",
      "ingredients": "Produce / Meat (Type) [Rare] + Produce / Meat (Type)",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/rare-claypot-medley.webp"
    },
    {
      "name": "Rare Mixed Grill",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Produce / Meat (Type) [Rare] + Produce / Meat (Type)",
      "station": "Oven",
      "strength": 70,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/rare-mixed-grill.webp"
    },
    {
      "name": "Sea Urchin Lobster Bisque",
      "type": "Meat · Soup",
      "ingredients": "Sea Urchin (Type) + Lobster",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/sea-urchin-lobster-bisque.webp"
    },
    {
      "name": "Seafood Clay Pot Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Seafood [Rare] + Grain",
      "station": "Oven",
      "strength": 70,
      "effect": "Lightfoot I",
      "lovedBy": "",
      "img": "assets/recipes/seafood-clay-pot-rice.webp"
    },
    {
      "name": "Seafood Combo Noodle Soup",
      "type": "Mixed · Main Dish",
      "ingredients": "Seafood [Rare] + Wheat",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Lightfoot I",
      "lovedBy": "",
      "img": "assets/recipes/seafood-combo-noodle-soup.webp"
    },
    {
      "name": "Seafood Congee",
      "type": "Mixed · Main Dish",
      "ingredients": "Seafood + Grain",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/seafood-congee.webp"
    },
    {
      "name": "Shellfish Congee",
      "type": "Mixed · Main Dish",
      "ingredients": "Shellfish + Grain",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/shellfish-congee.webp"
    },
    {
      "name": "Sizzling Mixed Fruit Skewers",
      "type": "Veggie · Grilled Dish",
      "ingredients": "Fruit + Fruit",
      "station": "Oven",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/sizzling-mixed-fruit-skewers.webp"
    },
    {
      "name": "Spring Noodle Soup",
      "type": "Veggie · Main Dish",
      "ingredients": "Wheat + Wheat",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/spring-noodle-soup.webp"
    },
    {
      "name": "Steamed Seafood",
      "type": "Meat · Stew",
      "ingredients": "Seafood + Seafood",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/steamed-seafood.webp"
    },
    {
      "name": "Tomato Braised Fish",
      "type": "Mixed · Stir-Fry",
      "ingredients": "Tomato + Freshwater Fish",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/tomato-braised-fish.webp"
    },
    {
      "name": "Tomato Lobster Bisque",
      "type": "Mixed · Soup",
      "ingredients": "Tomato + Lobster",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/tomato-lobster-bisque.webp"
    },
    {
      "name": "Veggie Rice Yogurt",
      "type": "Drink",
      "ingredients": "Rice + Vegetable",
      "station": "Blender",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/veggie-rice-yogurt.webp"
    },
    {
      "name": "Veggie Soba",
      "type": "Veggie · Main Dish",
      "ingredients": "Wheat + Vegetable",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/veggie-soba.webp"
    },
    {
      "name": "Veggie Stir-Fry",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Vegetable + Vegetable",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/veggie-stir-fry.webp"
    },
    {
      "name": "Wheat Cake",
      "type": "Dessert",
      "ingredients": "Grain + Egg",
      "station": "Oven",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/wheat-cake.webp"
    },
    {
      "name": "Bamboo Apple Slushie",
      "type": "Dessert",
      "ingredients": "Bamboo Shoot + Fruit [Rare]",
      "station": "Cooking Pot",
      "strength": 60,
      "effect": "Mighty Strike I",
      "lovedBy": "Yunguo",
      "img": "assets/recipes/bamboo-apple-slushie.webp"
    },
    {
      "name": "BBQ Meatshrooms",
      "type": "Mixed · Fried Food",
      "ingredients": "Mushroom + Seafood [Rare]",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Mighty Strike II",
      "lovedBy": "Rebella",
      "img": "assets/recipes/bbq-meatshrooms.webp"
    },
    {
      "name": "Blueberry Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Blue Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/blueberry-peach-bun.webp"
    },
    {
      "name": "Campfire-Grilled Fish",
      "type": "Meat · Grilled Dish",
      "ingredients": "Fish [Rare] + Fish",
      "station": "Oven",
      "strength": 90,
      "effect": "Angler's Strength II",
      "lovedBy": "",
      "img": "assets/recipes/campfire-grilled-fish.webp"
    },
    {
      "name": "Carapulcra Stew",
      "type": "Meat · Stew",
      "ingredients": "Meat (Type) [Rare] + Grain",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Quick Tilling II",
      "lovedBy": "Harpeno",
      "img": "assets/recipes/carapulcra-stew.webp"
    },
    {
      "name": "Caterpillar Fungus Herbal Remedy",
      "type": "Veggie · Stew",
      "ingredients": "Mushroom + Bamboo Shoot + Vegetable [Rare]",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "Dorjelang",
      "img": "assets/recipes/caterpillar-fungus-herbal-remedy.webp"
    },
    {
      "name": "Citrus Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Yellow Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/citrus-peach-bun.webp"
    },
    {
      "name": "Cloudlet Cookies",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Milk",
      "station": "Oven",
      "strength": 70,
      "effect": "",
      "lovedBy": "Medowlyn",
      "img": "assets/recipes/cloudlet-cookies.webp"
    },
    {
      "name": "Crimson Tassel Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Red Fruit",
      "station": "Oven",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/crimson-tassel-peach-bun.webp"
    },
    {
      "name": "Di San Xian",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Potato + Plump Eggplant / Strange Eggplant [Rare] + Pepper",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "Heyu",
      "img": "assets/recipes/di-san-xian.webp"
    },
    {
      "name": "Fruit Fiesta Donut",
      "type": "Dessert",
      "ingredients": "Wheat + Fruit [Rare]",
      "station": "Oven",
      "strength": 80,
      "effect": "",
      "lovedBy": "Tika",
      "img": "assets/recipes/fruit-fiesta-donut.webp"
    },
    {
      "name": "Kabuto Rice Bun",
      "type": "Dessert",
      "ingredients": "Plump Rice / Strange Rice [Rare] + Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Mighty Strike I",
      "lovedBy": "Isaki",
      "img": "assets/recipes/kabuto-rice-bun.webp"
    },
    {
      "name": "Pandan Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Green Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/pandan-peach-bun.webp"
    },
    {
      "name": "Waffle Fruit Tea",
      "type": "Drink",
      "ingredients": "Wheat + Fruit",
      "station": "Cooking Pot",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/waffle-fruit-tea.webp"
    },
    {
      "name": "Bamboo Infused Fish Soup",
      "type": "Mixed · Soup",
      "ingredients": "Bamboo Shoot + Vegetable + Fish [Rare]",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/bamboo-infused-fish-soup.webp"
    },
    {
      "name": "Braised Hodgepodge",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Mushroom + Plump Corn / Strange Corn [Rare] + Vegetable",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/braised-hodgepodge.webp"
    },
    {
      "name": "Chilled Fruit Noodles",
      "type": "Veggie · Main Dish",
      "ingredients": "Fruit + Plump Wheat / Strange Wheat [Rare]",
      "station": "Cooking Pot",
      "strength": 60,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/chilled-fruit-noodles.webp"
    },
    {
      "name": "Cream Cheese Garlic Bun",
      "type": "Dessert",
      "ingredients": "Plump Garlic / Strange Garlic [Rare] + Grain + Milk",
      "station": "Oven",
      "strength": 50,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/cream-cheese-garlic-bun.webp"
    },
    {
      "name": "Crystal-Glazed Fish with Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Freshwater Fish [Rare] + Rice + Vegetable",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Angler's Strength II",
      "lovedBy": "",
      "img": "assets/recipes/crystal-glazed-fish-with-rice.webp"
    },
    {
      "name": "Dreamy Fish Trio",
      "type": "Mixed · Fried Food",
      "ingredients": "Saltwater Fish [Stellar] + Mushroom + Tomato",
      "station": "Cooking Pot",
      "strength": 130,
      "effect": "Angler's Strength III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-fish-trio.webp"
    },
    {
      "name": "Dreamy Garden's Bounty Feast",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Bamboo Shoot + Vegetable [Stellar] + Flower",
      "station": "Cooking Pot",
      "strength": 120,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-gardens-bounty-feast.webp"
    },
    {
      "name": "Dreamy Miracle Garlic Lobster",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Lobster [Stellar] + Vegetable + Garlic + Shellfish",
      "station": "Oven",
      "strength": 140,
      "effect": "Lightfoot III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-miracle-garlic-lobster.webp"
    },
    {
      "name": "Dreamy Ruby & Emerald Fish Feast",
      "type": "Mixed · Stew",
      "ingredients": "Freshwater Fish [Stellar] + Green Vegetable + Red Vegetable",
      "station": "Cooking Pot",
      "strength": 140,
      "effect": "Angler's Strength III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-ruby-and-emerald-fish-feast.webp"
    },
    {
      "name": "Field & Orchard Salad",
      "type": "Veggie · Main Dish",
      "ingredients": "Yellow Fruit + Green Fruit + Red Fruit",
      "station": "Cooking Pot",
      "strength": 60,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/field-and-orchard-salad.webp"
    },
    {
      "name": "Floral Melon Pie",
      "type": "Dessert",
      "ingredients": "Plump Melon / Strange Melon [Rare] + Wheat + Flower",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/floral-melon-pie.webp"
    },
    {
      "name": "Floral Melon Tea",
      "type": "Drink",
      "ingredients": "Melon + Flower + Melon",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/floral-melon-tea.webp"
    },
    {
      "name": "Fruity Wheat Milk",
      "type": "Drink",
      "ingredients": "Fruit [Rare] + Wheat + Milk",
      "station": "Blender",
      "strength": 60,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/fruity-wheat-milk.webp"
    },
    {
      "name": "Grilled Shrimp & Lobster Fruit Platter",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Shrimp + Shrimp [Rare] + Fruit",
      "station": "Oven",
      "strength": 120,
      "effect": "Lightfoot II",
      "lovedBy": "",
      "img": "assets/recipes/grilled-shrimp-and-lobster-fruit-platter.webp"
    },
    {
      "name": "Hearty Fish & Veggie Ramen",
      "type": "Mixed · Main Dish",
      "ingredients": "Fish + Vegetable + Plump Wheat / Strange Wheat [Rare]",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/hearty-fish-and-veggie-ramen.webp"
    },
    {
      "name": "Hexian Fruity Rice Drink",
      "type": "Drink",
      "ingredients": "Rice + Apple + Plum",
      "station": "Blender",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/hexian-fruity-rice-drink.webp"
    },
    {
      "name": "Hexian Rice & Wheat Milk",
      "type": "Drink",
      "ingredients": "Wheat + Rice + Milk",
      "station": "Blender",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/hexian-rice-and-wheat-milk.webp"
    },
    {
      "name": "Jumbo Fish Temaki",
      "type": "Mixed · Main Dish",
      "ingredients": "Saltwater Fish + Vegetable + Plump Rice / Strange Rice [Rare]",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/jumbo-fish-temaki.webp"
    },
    {
      "name": "Prime Veggie Wheat Blend",
      "type": "Drink",
      "ingredients": "Wheat + Vegetable [Rare] + Wheat",
      "station": "Blender",
      "strength": 70,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/prime-veggie-wheat-blend.webp"
    },
    {
      "name": "Rare Crab & Spring Bamboo Broth",
      "type": "Mixed · Soup",
      "ingredients": "Crab [Rare] + Bamboo Shoot + Bamboo Shoot",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/rare-crab-and-spring-bamboo-broth.webp"
    },
    {
      "name": "Rustic Veggie Pizza",
      "type": "Veggie · Main Dish",
      "ingredients": "Mushroom + Wheat + Cucumber",
      "station": "Oven",
      "strength": 60,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/rustic-veggie-pizza.webp"
    },
    {
      "name": "Sea Breeze Pizza",
      "type": "Mixed · Main Dish",
      "ingredients": "Seafood + Vegetable + Plump Wheat / Strange Wheat [Rare]",
      "station": "Oven",
      "strength": 110,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/sea-breeze-pizza.webp"
    },
    {
      "name": "Seared Seafood Platter",
      "type": "Meat · Grilled Dish",
      "ingredients": "Saltwater Fish [Rare] + Shrimp / Lobster + Shellfish",
      "station": "Oven",
      "strength": 80,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/seared-seafood-platter.webp"
    },
    {
      "name": "Seaside Skewers",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Seafood [Rare] + Fruit + Meat",
      "station": "Oven",
      "strength": 70,
      "effect": "Lightfoot I",
      "lovedBy": "",
      "img": "assets/recipes/seaside-skewers.webp"
    },
    {
      "name": "Shrimp & Fish Tempura",
      "type": "Meat · Fried Food",
      "ingredients": "Fish + Grain + Shrimp / Lobster [Rare]",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/shrimp-and-fish-tempura.webp"
    },
    {
      "name": "Spicy Lobster Soup",
      "type": "Mixed · Stew",
      "ingredients": "Fruit + Pepper + Lobster [Rare]",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Lightfoot II",
      "lovedBy": "",
      "img": "assets/recipes/spicy-lobster-soup.webp"
    },
    {
      "name": "Spicy Smash-atouille Rice",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Plump Eggplant / Strange Eggplant [Rare] + Pepper + Rice",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/spicy-smash-atouille-rice.webp"
    },
    {
      "name": "Steamed Rice Cake",
      "type": "Dessert",
      "ingredients": "Grain + Rice + Milk",
      "station": "Oven",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/steamed-rice-cake.webp"
    },
    {
      "name": "Strawberry Shortcake",
      "type": "Dessert",
      "ingredients": "Milk + Wheat + Strawberry",
      "station": "Oven",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/strawberry-shortcake.webp"
    },
    {
      "name": "Taffean Fruit Blend",
      "type": "Drink",
      "ingredients": "Cactus Fruit + Avocado + Mango",
      "station": "Blender",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/taffean-fruit-blend.webp"
    },
    {
      "name": "Tomato & Shoot Borscht",
      "type": "Veggie · Stew",
      "ingredients": "Plump Tomato / Strange Tomato [Rare] + Bamboo Shoot + Potato",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/tomato-and-shoot-borscht.webp"
    },
    {
      "name": "Urchin Shell Steamed Egg",
      "type": "Meat · Stir-Fry",
      "ingredients": "Sea Urchin (Type) [Rare] + Crab + Egg",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Lightfoot I",
      "lovedBy": "",
      "img": "assets/recipes/urchin-shell-steamed-egg.webp"
    },
    {
      "name": "Vibrant Veggie Juice",
      "type": "Drink",
      "ingredients": "Red Fruit + Green Vegetable + Yellow Fruit",
      "station": "Blender",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/vibrant-veggie-juice.webp"
    },
    {
      "name": "Dreamy Coast Seafood Feast",
      "type": "Mixed · Stir-Fry",
      "ingredients": "Shrimp [Stellar] + Fish + Vegetable + Mushroom",
      "station": "Cooking Pot",
      "strength": 170,
      "effect": "Lightfoot III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-coast-seafood-feast.webp"
    },
    {
      "name": "Dreamy Fresh-Catch Sushi",
      "type": "Mixed · Main Dish",
      "ingredients": "Fish [Stellar] + Rice + Rice + Vegetable",
      "station": "Cooking Pot",
      "strength": 180,
      "effect": "Angler's Strength III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-fresh-catch-sushi.webp"
    },
    {
      "name": "Dreamy Golden Fried Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Meat + Egg + Vegetable + Dreamcrown Rice [Stellar]",
      "station": "Cooking Pot",
      "strength": 150,
      "effect": "Quick Tilling III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-golden-fried-rice.webp"
    },
    {
      "name": "Dreamy Seabreeze Lobster Stew",
      "type": "Meat · Stew",
      "ingredients": "Lobster [Rare] + Freshwater Fish + Shellfish + Mushroom",
      "station": "Cooking Pot",
      "strength": 120,
      "effect": "Angler's Strength II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-seabreeze-lobster-stew.webp"
    },
    {
      "name": "Dreamy Shellfish & Seafood Platter",
      "type": "Meat Dish · Stew",
      "ingredients": "Lobster + Mushroom + Crab + Shellfish [Stellar]",
      "station": "Cooking Pot",
      "strength": 170,
      "effect": "Lightfoot III",
      "lovedBy": "Dorjelang",
      "img": "assets/recipes/dreamy-shellfish-and-seafood-platter.webp"
    },
    {
      "name": "Dreamy Stargazy Blueberry Pie",
      "type": "Dessert",
      "ingredients": "Fish + Wheat + Shellfish + Dreamcrown Blueberry [Stellar]",
      "station": "Oven",
      "strength": 170,
      "effect": "Mighty Strike III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-stargazy-blueberry-pie.webp"
    },
    {
      "name": "Dreamy Strawberry Shortcake",
      "type": "Dessert",
      "ingredients": "Milk + Milk + Wheat + Dreamcrown Strawberry [Stellar]",
      "station": "Oven",
      "strength": 130,
      "effect": "Mighty Strike III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-strawberry-shortcake.webp"
    },
    {
      "name": "Dreamy Tomato Noodle Soup",
      "type": "Veggie · Main Dish",
      "ingredients": "Garlic + Wheat + Milk + Dreamcrown Tomato [Stellar]",
      "station": "Cooking Pot",
      "strength": 150,
      "effect": "Quick Tilling III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-tomato-noodle-soup.webp"
    },
    {
      "name": "Fruity Rice Cake Trio",
      "type": "Dessert",
      "ingredients": "Plump Rice / Strange Rice [Rare] + Green Fruit + Red Fruit + Yellow Fruit",
      "station": "Oven",
      "strength": 100,
      "effect": "Power Spread II",
      "lovedBy": "",
      "img": "assets/recipes/fruity-rice-cake-trio.webp"
    },
    {
      "name": "Granny's Veggie Fried Rice",
      "type": "Veggie · Main Dish",
      "ingredients": "Carrot + Tomato + Cabbage + Grain [Stellar]",
      "station": "Cooking Pot",
      "strength": 160,
      "effect": "Quick Tilling III",
      "lovedBy": "Yunguo",
      "img": "assets/recipes/grannys-veggie-fried-rice.webp"
    },
    {
      "name": "Rainbow Fruit Rice Bowl",
      "type": "Veggie · Main Dish",
      "ingredients": "Yellow Fruit + Green Fruit + Red Fruit + Grain [Rare]",
      "station": "Cooking Pot",
      "strength": 110,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/rainbow-fruit-rice-bowl.webp"
    },
    {
      "name": "Rice Cake Noodles with Veggies & Mushrooms",
      "type": "Veggie · Main Dish",
      "ingredients": "Wheat + Rice + Mushroom + Vegetable",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/rice-cake-noodles-with-veggies-and-mushrooms.webp"
    },
    {
      "name": "Seasonal Veggie BBQ Party",
      "type": "Veggie · Grilled Dish",
      "ingredients": "Plump Potato / Strange Potato [Rare] + Plump Tomato / Strange Tomato [Rare] + Plump Carrot / Strange Carrot [Rare] + Plump Cucumber / Strange Cucumber [Rare]",
      "station": "Oven",
      "strength": 100,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/seasonal-veggie-bbq-party.webp"
    },
    {
      "name": "Tricolor Veggie Rice Bake",
      "type": "Veggie · Main Dish",
      "ingredients": "Grain [Rare] + Green Vegetable + Red Vegetable + Yellow Vegetable",
      "station": "Oven",
      "strength": 110,
      "effect": "Power Spread II",
      "lovedBy": "",
      "img": "assets/recipes/tricolor-veggie-rice-bake.webp"
    },
    {
      "name": "Fried Fish & Tomato Pizza",
      "type": "Mixed · Main Dish",
      "ingredients": "Tomato + Fish + Wheat",
      "station": "Oven",
      "strength": 60,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/fried-fish-and-tomato-pizza.webp"
    },
    {
      "name": "Miracle Feast Barrel Punch",
      "type": "Miracle Feast · Drink",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-barrel-punch.webp"
    },
    {
      "name": "Miracle Feast Blazing Stir-Fry",
      "type": "Miracle Feast · Stir-Fry",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-blazing-stir-fry.webp"
    },
    {
      "name": "Miracle Feast Bountiful Rice",
      "type": "Miracle Feast · Main Dish",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-bountiful-rice.webp"
    },
    {
      "name": "Miracle Feast Claypot Soup",
      "type": "Miracle Feast · Soup",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-claypot-soup.webp"
    },
    {
      "name": "Miracle Feast Dessert Tower",
      "type": "Miracle Feast · Dessert",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-dessert-tower.webp"
    },
    {
      "name": "Miracle Feast Golden Fry Bowl",
      "type": "Miracle Feast · Fried Food",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-golden-fry-bowl.webp"
    },
    {
      "name": "Miracle Feast Mega Skewer",
      "type": "Miracle Feast · Grilled Dish",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-mega-skewer.webp"
    },
    {
      "name": "Miracle Feast Stew",
      "type": "Miracle Feast · Stew",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-stew.webp"
    },
    {
      "name": "Mysterious Baked Treat",
      "type": "Mysterious Dish",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 10,
      "effect": "Food Poisoning",
      "lovedBy": "",
      "img": "assets/recipes/mysterious-baked-treat.webp"
    },
    {
      "name": "Mysterious Dish",
      "type": "Mysterious Dish",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 10,
      "effect": "Food Poisoning",
      "lovedBy": "",
      "img": "assets/recipes/mysterious-dish.webp"
    },
    {
      "name": "Mysterious Juice",
      "type": "Mysterious Dish",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 10,
      "effect": "Food Poisoning",
      "lovedBy": "",
      "img": "assets/recipes/mysterious-juice.webp"
    }
  ],
  "fish": [
    {
      "name": "Golden Threadfin Bream",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 21,
      "img": "assets/creatures/golden-threadfin-bream.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Blackspot Tuskfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 256,
      "img": "assets/creatures/blackspot-tuskfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Silver Pomfret",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 21,
      "img": "assets/creatures/silver-pomfret.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Longtail Butterfly Ray",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "75 – 150",
      "price": 230,
      "img": "assets/creatures/longtail-butterfly-ray.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Regal Tang",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 57,
      "img": "assets/creatures/regal-tang.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Blue Blanquillo",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 40,
      "img": "assets/creatures/blue-blanquillo.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Moonfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "110 – 209",
      "price": 246,
      "img": "assets/creatures/moonfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Emperor Angelfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 48,
      "img": "assets/creatures/emperor-angelfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Large Yellow Croaker",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 49,
      "img": "assets/creatures/large-yellow-croaker.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Sardine",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 19,
      "img": "assets/creatures/sardine.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Pink Square Anthias",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 58,
      "img": "assets/creatures/pink-square-anthias.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Hexia",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Ornate Angelfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 246,
      "img": "assets/creatures/ornate-angelfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Bluelined Angelfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 21,
      "img": "assets/creatures/bluelined-angelfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Hexia",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Bay Salmon",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 18,
      "img": "assets/creatures/bay-salmon.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Small Yellow Croaker",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "12 – 24",
      "price": 21,
      "img": "assets/creatures/small-yellow-croaker.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Blue Trim Parrotfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 48,
      "img": "assets/creatures/blue-trim-parrotfish.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Red-Breasted Wrasse",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 52,
      "img": "assets/creatures/red-breasted-wrasse.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Royal Angelfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 48,
      "img": "assets/creatures/royal-angelfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Leopard Whipray",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "75 – 150",
      "price": 159,
      "img": "assets/creatures/leopard-whipray.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Blue Tang",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 57,
      "img": "assets/creatures/blue-tang.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Anchovy",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 21,
      "img": "assets/creatures/anchovy.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Taffeh",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Red Hind",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 47,
      "img": "assets/creatures/red-hind.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Taffeh",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Four-Line Wrasse",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 49,
      "img": "assets/creatures/four-line-wrasse.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Yellowfin Tuna",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "60 – 120",
      "price": 234,
      "img": "assets/creatures/yellowfin-tuna.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Rainbow Parrotfish",
      "group": "fish",
      "type": "Coral Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 218,
      "img": "assets/creatures/rainbow-parrotfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Whiptail Stingray",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "75 – 150",
      "price": 234,
      "img": "assets/creatures/whiptail-stingray.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Yellow Boxfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Daytime",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "6 – 10",
      "price": 49,
      "img": "assets/creatures/yellow-boxfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Milkfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "12 – 24",
      "price": 21,
      "img": "assets/creatures/milkfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Clownfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 47,
      "img": "assets/creatures/clownfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Barred Spinefoot",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 52,
      "img": "assets/creatures/barred-spinefoot.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Giant Bluefin Tuna",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "100 – 190",
      "price": 240,
      "img": "assets/creatures/giant-bluefin-tuna.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Fairy Basslet",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 234,
      "img": "assets/creatures/fairy-basslet.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Turbot",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 18,
      "img": "assets/creatures/turbot.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Gray Angelfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 22,
      "img": "assets/creatures/gray-angelfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Largetooth Flounder",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 18,
      "img": "assets/creatures/largetooth-flounder.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Unicorn Sole",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 43,
      "img": "assets/creatures/unicorn-sole.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Orangeback Fairy-Wrasse",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "3 – 5",
      "price": 0,
      "img": "assets/creatures/orangeback-fairy-wrasse.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Cod",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "36 – 72",
      "price": 0,
      "img": "assets/creatures/cod.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Seagrass Wrasse",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "3 – 5",
      "price": 239,
      "img": "assets/creatures/seagrass-wrasse.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Yellowfin Seabream",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "8 – 16",
      "price": 19,
      "img": "assets/creatures/yellowfin-seabream.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Ocean Sunfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "120 – 216",
      "price": 0,
      "img": "assets/creatures/ocean-sunfish.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Tiger Puffer",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "16 – 32",
      "price": 0,
      "img": "assets/creatures/tiger-puffer.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Snowflake Moray",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "60 – 120",
      "price": 34,
      "img": "assets/creatures/snowflake-moray.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Pinktail Triggerfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 21,
      "img": "assets/creatures/pinktail-triggerfish.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Brown-Marbled Grouper",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "60 – 120",
      "price": 26,
      "img": "assets/creatures/brown-marbled-grouper.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Yellowback Demoiselle",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "3 – 5",
      "price": 21,
      "img": "assets/creatures/yellowback-demoiselle.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Round Ribbontail Ray",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "75 – 150",
      "price": 247,
      "img": "assets/creatures/round-ribbontail-ray.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Peacock Flounder",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "30 – 60",
      "price": 216,
      "img": "assets/creatures/peacock-flounder.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Bluefin Tuna",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "100 – 190",
      "price": 286,
      "img": "assets/creatures/bluefin-tuna.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Sheepshead Wrasse",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "110 – 209",
      "price": 250,
      "img": "assets/creatures/sheepshead-wrasse.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Peppermint Angelfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "6 – 10",
      "price": 247,
      "img": "assets/creatures/peppermint-angelfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Hexia",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Bluecheek Butterflyfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "20 – 40",
      "price": 203,
      "img": "assets/creatures/bluecheek-butterflyfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Taffeh",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Black-Saddled Coral Grouper",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "8 – 16",
      "price": 211,
      "img": "assets/creatures/black-saddled-coral-grouper.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Smallscale Toothfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "36 – 72",
      "price": 34,
      "img": "assets/creatures/smallscale-toothfish.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Red Stingray",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "60 – 95",
      "price": 40,
      "img": "assets/creatures/red-stingray.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Leopard Coral Grouper",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 36,
      "img": "assets/creatures/leopard-coral-grouper.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "King Salmon",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 49,
      "img": "assets/creatures/king-salmon.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Orangeside Triggerfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 51,
      "img": "assets/creatures/orangeside-triggerfish.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Half-And-Half Chromis",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 48,
      "img": "assets/creatures/half-and-half-chromis.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Leopard Flounder",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 47,
      "img": "assets/creatures/leopard-flounder.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Peacock Sole",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 53,
      "img": "assets/creatures/peacock-sole.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Bluespotted Ribbontail Ray",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "60 – 95",
      "price": 49,
      "img": "assets/creatures/bluespotted-ribbontail-ray.webp",
      "location": "Biển (Saltwater)",
      "locCat": "sea",
      "galaxy": "Biển",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Whitetail Dascyllus",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "6 – 10",
      "price": 49,
      "img": "assets/creatures/whitetail-dascyllus.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Golden Pinecone Fish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "3 – 5",
      "price": 39,
      "img": "assets/creatures/golden-pinecone-fish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Hexia",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Spiny Hatchetfish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "3 – 5",
      "price": 57,
      "img": "assets/creatures/spiny-hatchetfish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Canary Wrasse",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "1.5 – 2.5",
      "price": 49,
      "img": "assets/creatures/canary-wrasse.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Leatherjacket Fish",
      "group": "fish",
      "type": "Saltwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "36 – 72",
      "price": 49,
      "img": "assets/creatures/leatherjacket-fish.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Taffeh",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Grass Carp",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 18,
      "img": "assets/creatures/grass-carp.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Mosquitofish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 19,
      "img": "assets/creatures/mosquitofish.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Bluegill",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 47,
      "img": "assets/creatures/bluegill.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Black Carp",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "32 – 72",
      "price": 21,
      "img": "assets/creatures/black-carp.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Hexia",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Shadow Bass",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 51,
      "img": "assets/creatures/shadow-bass.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Sockeye Salmon",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 169,
      "img": "assets/creatures/sockeye-salmon.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Black Tilapia",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 18,
      "img": "assets/creatures/black-tilapia.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Red Tilapia",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 21,
      "img": "assets/creatures/red-tilapia.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Phoenix Barb",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 53,
      "img": "assets/creatures/phoenix-barb.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Piranha",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 21,
      "img": "assets/creatures/piranha.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Taffeh",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Orange-Blotched Pacu",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "60 – 120",
      "price": 238,
      "img": "assets/creatures/orange-blotched-pacu.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Hooksnout Carp",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "12 – 24",
      "price": 21,
      "img": "assets/creatures/hooksnout-carp.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Light's Bitterling",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 47,
      "img": "assets/creatures/lights-bitterling.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "River Tonguesole",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 190,
      "img": "assets/creatures/river-tonguesole.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Dwarf Snakehead",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "30 – 60",
      "price": 208,
      "img": "assets/creatures/dwarf-snakehead.webp",
      "location": "Biển (Coastal)",
      "locCat": "sea",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Red-Striped Perch",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "8 – 16",
      "price": 49,
      "img": "assets/creatures/red-striped-perch.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Spined Loach",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 43,
      "img": "assets/creatures/spined-loach.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Electric Yellow Cichlid",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 21,
      "img": "assets/creatures/electric-yellow-cichlid.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Hummingbird Tetra",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 49,
      "img": "assets/creatures/hummingbird-tetra.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Royal Tetra",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 209,
      "img": "assets/creatures/royal-tetra.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Arapaima",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "100 – 190",
      "price": 168,
      "img": "assets/creatures/arapaima.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Goldfish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "8 – 16",
      "price": 18,
      "img": "assets/creatures/goldfish.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Pond Smelt",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "3 – 5",
      "price": 42,
      "img": "assets/creatures/pond-smelt.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Chum Salmon",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "36 – 72",
      "price": 33,
      "img": "assets/creatures/chum-salmon.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Noodlefish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 21,
      "img": "assets/creatures/noodlefish.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Red Garra",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 26,
      "img": "assets/creatures/red-garra.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Silver Arowana",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "100 – 190",
      "price": 198,
      "img": "assets/creatures/silver-arowana.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Giant Freshwater Stingray",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "75 – 150",
      "price": 225,
      "img": "assets/creatures/giant-freshwater-stingray.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Zebrafish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "1.5 – 2.5",
      "price": 47,
      "img": "assets/creatures/zebrafish.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Whitespotted Pike",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "100 – 190",
      "price": 226,
      "img": "assets/creatures/whitespotted-pike.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Blackspotted Pike",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "100 – 190",
      "price": 248,
      "img": "assets/creatures/blackspotted-pike.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Silver Pacu",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "8 – 16",
      "price": 36,
      "img": "assets/creatures/silver-pacu.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Gold Leopard Dojo Loach",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "20 – 40",
      "price": 51,
      "img": "assets/creatures/gold-leopard-dojo-loach.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Spaghetti Eel",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "42 – 84",
      "price": 0,
      "img": "assets/creatures/spaghetti-eel.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Sweetfish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "12 – 24",
      "price": 21,
      "img": "assets/creatures/sweetfish.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Mint Tetra",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 58,
      "img": "assets/creatures/mint-tetra.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Burton's Mouthbrooder",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "16 – 32",
      "price": 48,
      "img": "assets/creatures/burtons-mouthbrooder.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Lyretail Killifish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4 – 8",
      "price": 45,
      "img": "assets/creatures/lyretail-killifish.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Redfin Pickerel",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "12 – 24",
      "price": 55,
      "img": "assets/creatures/redfin-pickerel.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Shiro Utsuri Koi",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 48,
      "img": "assets/creatures/shiro-utsuri-koi.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Argus Snakehead",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "30 – 60",
      "price": 52,
      "img": "assets/creatures/argus-snakehead.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Target Puffer",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "8 – 16",
      "price": 48,
      "img": "assets/creatures/target-puffer.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Golden Puffer",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "6 – 10",
      "price": 48,
      "img": "assets/creatures/golden-puffer.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Neon Tetra",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "1.5 – 2.5",
      "price": 48,
      "img": "assets/creatures/neon-tetra.webp",
      "location": "Sông (River)",
      "locCat": "river",
      "galaxy": "Taffeh",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Rainbow Trout",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 49,
      "img": "assets/creatures/rainbow-trout.webp",
      "location": "Hồ trên núi (Mountain Lake)",
      "locCat": "mountain_lake",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Golden Rainbow Trout",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 234,
      "img": "assets/creatures/golden-rainbow-trout.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Speckled Peacock Bass",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 48,
      "img": "assets/creatures/speckled-peacock-bass.webp",
      "location": "Hồ trên núi (Mountain Lake)",
      "locCat": "mountain_lake",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Blue Neon Cichlid",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 183,
      "img": "assets/creatures/blue-neon-cichlid.webp",
      "location": "Hồ trên núi (Mountain Lake)",
      "locCat": "mountain_lake",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Red-Spotted Loach",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 47,
      "img": "assets/creatures/red-spotted-loach.webp",
      "location": "Hồ trên núi (Mountain Lake)",
      "locCat": "mountain_lake",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Yellow Dappled Koi",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 44,
      "img": "assets/creatures/yellow-dappled-koi.webp",
      "location": "Hồ trên núi (Mountain Lake)",
      "locCat": "mountain_lake",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Alligator Gar",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "100 – 190",
      "price": 198,
      "img": "assets/creatures/alligator-gar.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Obscure Pufferfish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "16 – 32",
      "price": 0,
      "img": "assets/creatures/obscure-pufferfish.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Rainbow Shiner",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "1.5 – 2.5",
      "price": 40,
      "img": "assets/creatures/rainbow-shiner.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Sharpbelly",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "3 – 5",
      "price": 21,
      "img": "assets/creatures/sharpbelly.webp",
      "location": "Hồ trên núi (Mountain Lake)",
      "locCat": "mountain_lake",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Taimen",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "100 – 190",
      "price": 286,
      "img": "assets/creatures/taimen.webp",
      "location": "Hồ trên núi (Mountain Lake)",
      "locCat": "mountain_lake",
      "galaxy": "Hexia",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Obscure Snakehead",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "30 – 60",
      "price": 234,
      "img": "assets/creatures/obscure-snakehead.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Calico Koi",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "36 – 72",
      "price": 45,
      "img": "assets/creatures/calico-koi.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Red-Line Torpedo Barb",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 56,
      "img": "assets/creatures/red-line-torpedo-barb.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Hexia",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Rice Fish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 49,
      "img": "assets/creatures/rice-fish.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "White Cloud Minnow",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 40,
      "img": "assets/creatures/white-cloud-minnow.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Hexia",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Golden Wonder Killifish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.5 – 2.5",
      "price": 51,
      "img": "assets/creatures/golden-wonder-killifish.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Giant Snakehead",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "100 – 190",
      "price": 217,
      "img": "assets/creatures/giant-snakehead.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Oscar",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 52,
      "img": "assets/creatures/oscar.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Taffeh",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Blackfin Pearlfish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 43,
      "img": "assets/creatures/blackfin-pearlfish.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Ropefish",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "20 – 40",
      "price": 225,
      "img": "assets/creatures/ropefish.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Tiểu đảo Starsea",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Kaluga",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "100 – 190",
      "price": 0,
      "img": "assets/creatures/kaluga.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "XL",
      "sizeLabel": "Bóng Rất Lớn (XL)"
    },
    {
      "name": "Fire Eel",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "42 – 84",
      "price": 45,
      "img": "assets/creatures/fire-eel.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Chung (Mọi đảo)",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "Rose Danio",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "1.5 – 2.5",
      "price": 48,
      "img": "assets/creatures/rose-danio.webp",
      "location": "Hồ thấp (Lowland Lake)",
      "locCat": "lowland_lake",
      "galaxy": "Hexia",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Redmoon Snakehead",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "30 – 60",
      "price": 234,
      "img": "assets/creatures/redmoon-snakehead.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "M",
      "sizeLabel": "Bóng Vừa (M)"
    },
    {
      "name": "Eel Loach",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "3 – 5",
      "price": 21,
      "img": "assets/creatures/eel-loach.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "S",
      "sizeLabel": "Bóng Nhỏ (S)"
    },
    {
      "name": "Cherry Salmon",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "36 – 72",
      "price": 0,
      "img": "assets/creatures/cherry-salmon.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    },
    {
      "name": "River Trout",
      "group": "fish",
      "type": "Freshwater Fish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "36 – 72",
      "price": 221,
      "img": "assets/creatures/river-trout.webp",
      "location": "Nước ngọt (Sông / Hồ)",
      "locCat": "river",
      "galaxy": "Nước ngọt",
      "sizeTier": "L",
      "sizeLabel": "Bóng Lớn (L)"
    }
  ],
  "bugs": [
    {
      "name": "Sea Cactus",
      "group": "bug",
      "type": "Mollusk",
      "time": "Any time",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "9 – 18",
      "price": 68,
      "img": "assets/creatures/sea-cactus.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Langoustine",
      "group": "bug",
      "type": "Crayfish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "14.4 – 21.6",
      "price": 78,
      "img": "assets/creatures/langoustine.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Three-Spot Swimming Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "9 – 18",
      "price": 78,
      "img": "assets/creatures/three-spot-swimming-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Crystal Crab",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "9 – 18",
      "price": 88,
      "img": "assets/creatures/crystal-crab.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Electric Blue Hermit Crab",
      "group": "bug",
      "type": "Hermit Crab",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 9",
      "price": 78,
      "img": "assets/creatures/electric-blue-hermit-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Melo Melo",
      "group": "bug",
      "type": "Snail",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "14 – 28",
      "price": 286,
      "img": "assets/creatures/melo-melo.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Bubble-Tip Anemone",
      "group": "bug",
      "type": "Mollusk",
      "time": "Daytime",
      "weather": "Snowy",
      "season": "Winter",
      "size": "9 – 18",
      "price": 32,
      "img": "assets/creatures/bubble-tip-anemone.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Purple Reef Lobster",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "14.4 – 21.6",
      "price": 225,
      "img": "assets/creatures/purple-reef-lobster.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Royal Cloak Scallop",
      "group": "bug",
      "type": "Shellfish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "12 – 24",
      "price": 84,
      "img": "assets/creatures/royal-cloak-scallop.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Sea Pineapple",
      "group": "bug",
      "type": "Mollusk",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "9 – 18",
      "price": 32,
      "img": "assets/creatures/sea-pineapple.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Strawberry Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "5.2 – 9.2",
      "price": 77,
      "img": "assets/creatures/strawberry-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Blue Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "9 – 18",
      "price": 30,
      "img": "assets/creatures/blue-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Brown Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "9 – 18",
      "price": 78,
      "img": "assets/creatures/brown-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Milky Fiddler Crab",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "5.2 – 9.2",
      "price": 75,
      "img": "assets/creatures/milky-fiddler-crab.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Red Spiny Lobster",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "31 – 62",
      "price": 286,
      "img": "assets/creatures/red-spiny-lobster.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Green Rock Lobster",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "31 – 62",
      "price": 256,
      "img": "assets/creatures/green-rock-lobster.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Spear Lobster",
      "group": "bug",
      "type": "Lobster",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "31 – 62",
      "price": 78,
      "img": "assets/creatures/spear-lobster.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Argus Spiny Lobster",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "31 – 62",
      "price": 296,
      "img": "assets/creatures/argus-spiny-lobster.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Keeltail Mantis Shrimp",
      "group": "bug",
      "type": "Shrimp",
      "time": "Nighttime",
      "weather": "Snowy",
      "season": "Winter",
      "size": "13 – 21",
      "price": 84,
      "img": "assets/creatures/keeltail-mantis-shrimp.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Whiteleg Shrimp",
      "group": "bug",
      "type": "Shrimp",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.8 – 12",
      "price": 32,
      "img": "assets/creatures/whiteleg-shrimp.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Calling Fiddler Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.2 – 9.2",
      "price": 32,
      "img": "assets/creatures/calling-fiddler-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Stained Collector Urchin",
      "group": "bug",
      "type": "Sea Urchin",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "10 – 17",
      "price": 27,
      "img": "assets/creatures/stained-collector-urchin.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Giant Isopod",
      "group": "bug",
      "type": "Deep-Sea Isopod",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "28.8 – 45.6",
      "price": 289,
      "img": "assets/creatures/giant-isopod.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Round Bald Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.2 – 9.2",
      "price": 257,
      "img": "assets/creatures/round-bald-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Tuberculate Pebble Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Any time",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "5.2 – 9.2",
      "price": 32,
      "img": "assets/creatures/tuberculate-pebble-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Razor Clam",
      "group": "bug",
      "type": "Mollusk",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "15 – 21",
      "price": 32,
      "img": "assets/creatures/razor-clam.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Green Abalone",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4 – 8",
      "price": 88,
      "img": "assets/creatures/green-abalone.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Red Swimming Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "9 – 18",
      "price": 78,
      "img": "assets/creatures/red-swimming-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Calico Box Crab",
      "group": "bug",
      "type": "Crab",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "9 – 18",
      "price": 78,
      "img": "assets/creatures/calico-box-crab.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Deep-Sea Clawed Lobster",
      "group": "bug",
      "type": "Shrimp",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.8 – 12",
      "price": 77,
      "img": "assets/creatures/deep-sea-clawed-lobster.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Regal Thorny Oyster",
      "group": "bug",
      "type": "Shellfish",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "12 – 24",
      "price": 66,
      "img": "assets/creatures/regal-thorny-oyster.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Blue Lobster",
      "group": "bug",
      "type": "Crayfish",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "46 – 66",
      "price": 78,
      "img": "assets/creatures/blue-lobster.webp",
      "location": "Bờ biển / Bãi cát",
      "locCat": "shore",
      "galaxy": "Bờ biển"
    },
    {
      "name": "Golden Mantis Shrimp",
      "group": "bug",
      "type": "Insect",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "13 – 21",
      "price": 78,
      "img": "assets/creatures/golden-mantis-shrimp.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Sand Striker",
      "group": "bug",
      "type": "Insect",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "60 – 80",
      "price": 248,
      "img": "assets/creatures/sand-striker.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Skeleton Panda Sea Squirt",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "3 – 6",
      "price": 286,
      "img": "assets/creatures/skeleton-panda-sea-squirt.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Common Tiger",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4.6 – 7.6",
      "price": 21,
      "img": "assets/creatures/common-tiger.webp",
      "location": "Bay trên đồng cỏ / Hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Five-Bar Swordtail",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "5.4 – 9",
      "price": 43,
      "img": "assets/creatures/five-bar-swordtail.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Firefly",
      "group": "bug",
      "type": "Firefly",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2.7 – 3.6",
      "price": 21,
      "img": "assets/creatures/firefly.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Crimson Tip",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "4.6 – 7.6",
      "price": 21,
      "img": "assets/creatures/crimson-tip.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Azure Metallic Hedge Blue",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4.6 – 7.6",
      "price": 48,
      "img": "assets/creatures/azure-metallic-hedge-blue.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Common Bluebottle",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 9",
      "price": 45,
      "img": "assets/creatures/common-bluebottle.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Aurora Swallowtail",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4.6 – 7.6",
      "price": 234,
      "img": "assets/creatures/aurora-swallowtail.webp",
      "location": "Bay trên không / Hoa",
      "locCat": "air_flower",
      "galaxy": "Hexia"
    },
    {
      "name": "Constable Butterfly",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "3.75 – 6.3",
      "price": 159,
      "img": "assets/creatures/constable-butterfly.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Jade Baron",
      "group": "bug",
      "type": "Butterfly",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "5.4 – 9",
      "price": 173,
      "img": "assets/creatures/jade-baron.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Redbase Jezebel",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4.6 – 7.6",
      "price": 17,
      "img": "assets/creatures/redbase-jezebel.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Sixbar Swordtail",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 9",
      "price": 23,
      "img": "assets/creatures/sixbar-swordtail.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Empress Butterfly",
      "group": "bug",
      "type": "Garden Insects",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 9",
      "price": 234,
      "img": "assets/creatures/empress-butterfly.webp",
      "location": "Vườn hoa / Bụi cỏ",
      "locCat": "grass_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Helena Morpho",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "5.4 – 9",
      "price": 240,
      "img": "assets/creatures/helena-morpho.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Red False Acraea",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 9",
      "price": 58,
      "img": "assets/creatures/red-false-acraea.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Owl Butterfly",
      "group": "bug",
      "type": "Butterfly",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 9",
      "price": 213,
      "img": "assets/creatures/owl-butterfly.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Squeaking Silkmoth",
      "group": "bug",
      "type": "Moth",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "6 – 9.6",
      "price": 45,
      "img": "assets/creatures/squeaking-silkmoth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Hummingbird Hawkmoth",
      "group": "bug",
      "type": "Insect",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "10.2 – 18",
      "price": 207,
      "img": "assets/creatures/hummingbird-hawkmoth.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Red-Necked Longhorn Beetle",
      "group": "bug",
      "type": "Flying Beetle",
      "time": "Any time",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "2.7 – 3.6",
      "price": 21,
      "img": "assets/creatures/red-necked-longhorn-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Blue Riverdamselfly",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Nighttime",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "3.75 – 7.5",
      "price": 48,
      "img": "assets/creatures/blue-riverdamselfly.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Common Flangetail",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Any time",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "5.25 – 10.5",
      "price": 53,
      "img": "assets/creatures/common-flangetail.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Common Red Stag Beetle",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 48,
      "img": "assets/creatures/common-red-stag-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Small Tortoiseshell",
      "group": "bug",
      "type": "Butterfly",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "4.6 – 7.6",
      "price": 22,
      "img": "assets/creatures/small-tortoiseshell.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Giant Helicopter Damselfly",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Any time",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "5.25 – 10.5",
      "price": 21,
      "img": "assets/creatures/giant-helicopter-damselfly.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Giant Flower Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 49,
      "img": "assets/creatures/giant-flower-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Ghostly Silkmoth",
      "group": "bug",
      "type": "Insect",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "10.2 – 18",
      "price": 48,
      "img": "assets/creatures/ghostly-silkmoth.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Savagei Stag Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 220,
      "img": "assets/creatures/savagei-stag-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Spider Wasp",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "1.8 – 2.6",
      "price": 48,
      "img": "assets/creatures/spider-wasp.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Morgan's Sphinx Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "6 – 9.6",
      "price": 21,
      "img": "assets/creatures/morgans-sphinx-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Woolly Aphid",
      "group": "bug",
      "type": "Honey Bee",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "1.8 – 2.6",
      "price": 16,
      "img": "assets/creatures/woolly-aphid.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Snowy Window Firefly",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "2.7 – 3.6",
      "price": 55,
      "img": "assets/creatures/snowy-window-firefly.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Stinky Giant Mountain Ant",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "2 – 3.6",
      "price": 259,
      "img": "assets/creatures/stinky-giant-mountain-ant.webp",
      "location": "Vùng núi / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Núi"
    },
    {
      "name": "Great Purple Hairstreak",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4.6 – 7.6",
      "price": 234,
      "img": "assets/creatures/great-purple-hairstreak.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Pale Grass Blue",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4.6 – 7.6",
      "price": 16,
      "img": "assets/creatures/pale-grass-blue.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Golden Emperor Moth",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "10.2 – 18",
      "price": 45,
      "img": "assets/creatures/golden-emperor-moth.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Kabuto Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 47,
      "img": "assets/creatures/kabuto-beetle.webp",
      "location": "Thân cây (Tree Trunk)",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Oleander Hawk Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "6 – 9.6",
      "price": 44,
      "img": "assets/creatures/oleander-hawk-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Silk Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "10.2 – 18",
      "price": 18,
      "img": "assets/creatures/silk-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Unicolored Scarab Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring",
      "size": "2.7 – 3.6",
      "price": 21,
      "img": "assets/creatures/unicolored-scarab-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Indigo Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2.7 – 3.6",
      "price": 16,
      "img": "assets/creatures/indigo-beetle.webp",
      "location": "Thân cây / Bụi cây",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Elephant Hawk Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6 – 9.6",
      "price": 43,
      "img": "assets/creatures/elephant-hawk-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Milu Stag Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "6.3 – 10.5",
      "price": 52,
      "img": "assets/creatures/milu-stag-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Jewel Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "2.7 – 3.6",
      "price": 45,
      "img": "assets/creatures/jewel-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Moon Moth",
      "group": "bug",
      "type": "Cave Insects",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "10.2 – 18",
      "price": 199,
      "img": "assets/creatures/moon-moth.webp",
      "location": "Trong hang (Cave)",
      "locCat": "cave",
      "galaxy": "Hang động"
    },
    {
      "name": "Veil Hook Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "10.2 – 18",
      "price": 190,
      "img": "assets/creatures/veil-hook-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Green Flat-Horned Leaf Beetle",
      "group": "bug",
      "type": "Flying Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2.7 – 3.6",
      "price": 55,
      "img": "assets/creatures/green-flat-horned-leaf-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Metallic Wood-Boring Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 49,
      "img": "assets/creatures/metallic-wood-boring-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Goliath Beetle",
      "group": "bug",
      "type": "Flying Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 57,
      "img": "assets/creatures/goliath-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Green Tortoise Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2.7 – 3.6",
      "price": 48,
      "img": "assets/creatures/green-tortoise-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Rimmed Window Firefly",
      "group": "bug",
      "type": "Beetle",
      "time": "Nighttime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "2.7 – 3.6",
      "price": 47,
      "img": "assets/creatures/rimmed-window-firefly.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Rosalia Longhorn Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "2.7 – 3.6",
      "price": 252,
      "img": "assets/creatures/rosalia-longhorn-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Satin Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "6 – 9.6",
      "price": 48,
      "img": "assets/creatures/satin-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Giant Hornet",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4 – 6",
      "price": 17,
      "img": "assets/creatures/giant-hornet.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Gold-Spotted Flower Chafer",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 48,
      "img": "assets/creatures/gold-spotted-flower-chafer.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Ground Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2 – 3.4",
      "price": 19,
      "img": "assets/creatures/ground-beetle.webp",
      "location": "Đồng cỏ (Grassland)",
      "locCat": "grass_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Forest Caterpillar Hunter",
      "group": "bug",
      "type": "Ground Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2 – 3.4",
      "price": 231,
      "img": "assets/creatures/forest-caterpillar-hunter.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Six-Spot Ground Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2 – 3.4",
      "price": 21,
      "img": "assets/creatures/six-spot-ground-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Honeypot Ant",
      "group": "bug",
      "type": "Ant",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.8 – 3",
      "price": 21,
      "img": "assets/creatures/honeypot-ant.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Harvester Ant",
      "group": "bug",
      "type": "Ant",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.8 – 3",
      "price": 18,
      "img": "assets/creatures/harvester-ant.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "White-Lipped Snail",
      "group": "bug",
      "type": "Snail",
      "time": "Any time",
      "weather": "Rainy",
      "season": "Year-Round",
      "size": "2 – 3",
      "price": 16,
      "img": "assets/creatures/white-lipped-snail.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Leopard Gecko",
      "group": "bug",
      "type": "Gecko",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "15 – 25",
      "price": 237,
      "img": "assets/creatures/leopard-gecko.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Bombardier Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2 – 3.4",
      "price": 48,
      "img": "assets/creatures/bombardier-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Dark Stag Beetle",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "6.3 – 10.5",
      "price": 21,
      "img": "assets/creatures/dark-stag-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Guava Skipper",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "4.6 – 7.6",
      "price": 239,
      "img": "assets/creatures/guava-skipper.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Dung Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2 – 3.4",
      "price": 21,
      "img": "assets/creatures/dung-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Odorous House Ant",
      "group": "bug",
      "type": "Ant",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "1.8 – 3",
      "price": 48,
      "img": "assets/creatures/odorous-house-ant.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Metallic Comb-Clawed Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "2 – 3.4",
      "price": 234,
      "img": "assets/creatures/metallic-comb-clawed-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Army Ant",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.8 – 3",
      "price": 41,
      "img": "assets/creatures/army-ant.webp",
      "location": "Đồng cỏ (Đảo mùa tuyết)",
      "locCat": "grass_flower",
      "galaxy": "Season of Snowfall"
    },
    {
      "name": "Orchid Mantis",
      "group": "bug",
      "type": "Mantis",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "3.2 – 4.8",
      "price": 252,
      "img": "assets/creatures/orchid-mantis.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Honey Bee",
      "group": "bug",
      "type": "Honey Bee",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "1.8 – 2.6",
      "price": 47,
      "img": "assets/creatures/honey-bee.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Coffee Clearwing Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "6 – 9.6",
      "price": 58,
      "img": "assets/creatures/coffee-clearwing-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Green-Banded Urania",
      "group": "bug",
      "type": "Moth",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Spring, Summer",
      "size": "10.2 – 18",
      "price": 47,
      "img": "assets/creatures/green-banded-urania.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Sunset Moth",
      "group": "bug",
      "type": "Moth",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "10.2 – 18",
      "price": 42,
      "img": "assets/creatures/sunset-moth.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Cape Honey Bee",
      "group": "bug",
      "type": "Honey Bee",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.8 – 2.6",
      "price": 22,
      "img": "assets/creatures/cape-honey-bee.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Bumblebee",
      "group": "bug",
      "type": "Honey Bee",
      "time": "Daytime",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "1.8 – 2.6",
      "price": 49,
      "img": "assets/creatures/bumblebee.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Common Mapwing",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "4.6 – 7.6",
      "price": 48,
      "img": "assets/creatures/common-mapwing.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Common Yellow Swallowtail",
      "group": "bug",
      "type": "Butterfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 9",
      "price": 21,
      "img": "assets/creatures/common-yellow-swallowtail.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Dark Bee",
      "group": "bug",
      "type": "Honey Bee",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "1.8 – 2.6",
      "price": 21,
      "img": "assets/creatures/dark-bee.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Blushing Snail",
      "group": "bug",
      "type": "Snail",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2 – 3",
      "price": 48,
      "img": "assets/creatures/blushing-snail.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Yellow-Headed Yellowjacket",
      "group": "bug",
      "type": "Honey Bee",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "1.8 – 2.6",
      "price": 49,
      "img": "assets/creatures/yellow-headed-yellowjacket.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Crimson Marsh Glider",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.25 – 10.5",
      "price": 43,
      "img": "assets/creatures/crimson-marsh-glider.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Butterfly Dragonfly",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "5.25 – 10.5",
      "price": 55,
      "img": "assets/creatures/butterfly-dragonfly.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Wandering Glider",
      "group": "bug",
      "type": "Glider",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.25 – 10.5",
      "price": 21,
      "img": "assets/creatures/wandering-glider.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Banded Skimmer",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Daytime",
      "weather": "Rainy",
      "season": "Spring, Summer",
      "size": "5.25 – 10.5",
      "price": 51,
      "img": "assets/creatures/banded-skimmer.webp",
      "location": "Ven sông (Trời mưa)",
      "locCat": "river_edge",
      "galaxy": "Chung"
    },
    {
      "name": "Scarlet Skimmer",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "5.25 – 10.5",
      "price": 21,
      "img": "assets/creatures/scarlet-skimmer.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Blue Dasher",
      "group": "bug",
      "type": "Dragonfly",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.25 – 10.5",
      "price": 46,
      "img": "assets/creatures/blue-dasher.webp",
      "location": "Bay trên không / Gần hoa",
      "locCat": "air_flower",
      "galaxy": "Chung"
    },
    {
      "name": "Jupiter Isopod",
      "group": "bug",
      "type": "Woodlouse",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "0.18 – 0.3",
      "price": 48,
      "img": "assets/creatures/jupiter-isopod.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Clown Isopod",
      "group": "bug",
      "type": "Woodlouse",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter",
      "size": "0.18 – 0.3",
      "price": 43,
      "img": "assets/creatures/clown-isopod.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Candy Red Pill Millipede",
      "group": "bug",
      "type": "Woodlouse",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "4 – 6.8",
      "price": 204,
      "img": "assets/creatures/candy-red-pill-millipede.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Yeti Isopod",
      "group": "bug",
      "type": "Woodlouse",
      "time": "Any time",
      "weather": "Snowy",
      "season": "Winter",
      "size": "0.18 – 0.3",
      "price": 53,
      "img": "assets/creatures/yeti-isopod.webp",
      "location": "Bãi đá / Mỏ quặng",
      "locCat": "shore",
      "galaxy": "Islets"
    },
    {
      "name": "Giant Land Snail",
      "group": "bug",
      "type": "Snail",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "11 – 17",
      "price": 16,
      "img": "assets/creatures/giant-land-snail.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Mantis",
      "group": "bug",
      "type": "Mantis",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "5.4 – 7.8",
      "price": 23,
      "img": "assets/creatures/mantis.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Spotless Ladybug",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2.7 – 3.6",
      "price": 49,
      "img": "assets/creatures/spotless-ladybug.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "White Scarab Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Summer",
      "size": "2.7 – 3.6",
      "price": 26,
      "img": "assets/creatures/white-scarab-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Corrugated Leaf Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Winter, Spring",
      "size": "2.7 – 3.6",
      "price": 45,
      "img": "assets/creatures/corrugated-leaf-beetle.webp",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Black Chafer Beetle",
      "group": "bug",
      "type": "Beetle",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "2 – 3.4",
      "price": 23,
      "img": "assets/creatures/black-chafer-beetle.webp",
      "location": "Gần ruộng nông sản",
      "locCat": "tree_ground",
      "galaxy": "Chung"
    },
    {
      "name": "Blizzard Leopard Gecko",
      "group": "bug",
      "type": "Insect",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "15 – 25",
      "price": 234,
      "img": "assets/creatures/blizzard-leopard-gecko.webp",
      "location": "Đảo tuyết (Snowfield Islet)",
      "locCat": "tree_ground",
      "galaxy": "Season of Snowfall"
    }
  ],
  "doughGuide": [
    {
      "step": "Bước 1 (0–3 phút)",
      "title": "Check bảng giá Greenmarket & Đồ nội thất của Glenn",
      "desc": "Vừa vào game hãy mở ngay bảng Greenmarket xem hôm nay nông sản nào được thu mua giá cao (Fresh bonus). Nếu giá ở đảo mình thấp, ghé đảo bạn bè (kể cả khi họ offline) để tìm bảng giá cao rồi bán ké. Đồng thời xem hôm nay Glenn ưu tiên mua món nội thất DIY nào để chế tạo bán lấy thưởng."
    },
    {
      "step": "Bước 2 (3–8 phút)",
      "title": "Quét vòng bờ biển nhặt Vỏ sò, San hô & Vợt sinh vật bờ",
      "desc": "Chạy dọc hết vòng bờ biển trên đảo để nhặt Broken Shells (vỏ sò) và san hô — chúng mọc lại sau mỗi vài phút và KHÔNG tốn Stamina. Kết hợp vợt luôn Cua, Tôm hùm (Argus Spiny Lobster ~296 Dough, Giant Isopod ~289 Dough) nếu gặp. Một lượt gom đầy túi có thể bán được 1.000+ Dough rất nhanh."
    },
    {
      "step": "Bước 3 (Liên tục)",
      "title": "Trả toàn bộ đơn StarDash (Lãi cao nhất)",
      "desc": "Mở app StarDash kiểm tra đơn hàng của hàng xóm (thưởng ~150+ Dough/đơn ở cấp đầu). Ưu tiên làm các món dễ từ nguyên liệu nhặt được như Blissful Floral & Fruit Tea (Fruit/Flower + Flower ở Cooking Pot, vốn 0 đồng) hoặc Aromatic Fruit Tea (Fruit + Fruit)."
    },
    {
      "step": "Bước 4 (Tối ưu câu cá)",
      "title": "Bán thẳng cá xịn — Dùng cá rẻ nấu Catch of the Day Soup",
      "desc": "Các loài cá bóng Lớn/Rất Lớn giá cao (Bluefin Tuna 286, Taimen 286, Blackspot Tuskfish 256, Sheepshead Wrasse 250 Dough...) hoặc cá nhiều sao/Tím/Vàng thì bán thẳng cho Glenn. Cá thường giá rẻ (Bay Salmon, Grass Carp) giữ lại nấu Catch of the Day Soup (Fish + Fish ở Cooking Pot, +40 Stamina) vừa lấy XP nấu ăn tăng giá bán món, vừa hồi Stamina để cày tiếp."
    },
    {
      "step": "Bước 5 (Mỗi ngày)",
      "title": "Nhặt Sao trôi dạt, bắt Sao băng & làm nhiệm vụ Hàng Xóm",
      "desc": "Chú ý các ngôi sao 7 cánh (Drifting Stars) rơi trên đất và cầm vợt bắt Sao băng (Shooting Stars) khi thấy bay ngang để lấy thêm Dough thưởng. Tặng quà cho hàng xóm mỗi ngày để mở nhiệm vụ cốt truyện riêng — hoàn thành thưởng một cục Dough lớn."
    }
  ]
};
