// Auto-synced fallback for file:/// mode. Primary source: data.json
window.PETIT_PLANET_DATA = {
  "meta": {
    "game": "Petit Planet",
    "version": "1.2 (13 Loài Hoa + 17 Nông Sản)",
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
          ]
        },
        {
          "result": "cream",
          "parents": [
            [
              "green",
              "green"
            ]
          ]
        },
        {
          "result": "pastel_pink",
          "parents": [
            [
              "tangerine",
              "cream"
            ]
          ]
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
          ]
        },
        {
          "result": "mauve",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ]
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "mauve",
              "mauve"
            ]
          ]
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
          ]
        },
        {
          "result": "russet",
          "parents": [
            [
              "red",
              "red"
            ]
          ]
        },
        {
          "result": "sunset",
          "parents": [
            [
              "russet",
              "russet"
            ]
          ]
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
          ]
        },
        {
          "result": "cream",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ]
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "mauve",
              "mauve"
            ]
          ]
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
          ]
        },
        {
          "result": "lime",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ]
        },
        {
          "result": "violet",
          "parents": [
            [
              "champagne",
              "lime"
            ]
          ]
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
          ]
        },
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "red"
            ]
          ]
        },
        {
          "result": "lime",
          "parents": [
            [
              "canary",
              "canary"
            ]
          ]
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
          "note": "Wiki đang đánh dấu 'Pending in-game' (chưa xác nhận chính thức cặp lai tại bản 1.0)."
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
          ]
        },
        {
          "result": "saffron",
          "parents": [
            [
              "yellow",
              "yellow"
            ]
          ]
        },
        {
          "result": "jade_gold",
          "parents": [
            [
              "saffron",
              "saffron"
            ]
          ]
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
          ]
        },
        {
          "result": "rose_pink",
          "parents": [
            [
              "white",
              "white"
            ]
          ]
        },
        {
          "result": "coral",
          "parents": [
            [
              "yellow",
              "rose_pink"
            ]
          ]
        },
        {
          "result": "starlace",
          "parents": [
            [
              "sky_blue",
              "coral"
            ]
          ]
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
          ]
        },
        {
          "result": "primrose",
          "parents": [
            [
              "pink",
              "teal"
            ]
          ]
        },
        {
          "result": "twilight",
          "parents": [
            [
              "violet",
              "fuchsia"
            ]
          ]
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "twilight",
              "twilight"
            ]
          ]
        },
        {
          "result": "nightstar",
          "parents": [
            [
              "twilight",
              "primrose"
            ]
          ]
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
          ]
        },
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "purple"
            ]
          ]
        },
        {
          "result": "baby_blue",
          "parents": [
            [
              "white",
              "blue_and_white"
            ]
          ]
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "purple",
              "blush"
            ]
          ]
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
          ]
        },
        {
          "result": "pastel_pink",
          "parents": [
            [
              "yellow",
              "orange"
            ]
          ]
        },
        {
          "result": "amethyst",
          "parents": [
            [
              "pastel_pink",
              "pastel_pink"
            ]
          ]
        },
        {
          "result": "blush",
          "parents": [
            [
              "cream",
              "pastel_pink"
            ]
          ]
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
          ]
        },
        {
          "result": "tangerine",
          "parents": [
            [
              "yellow",
              "purple"
            ]
          ]
        },
        {
          "result": "blush",
          "parents": [
            [
              "white",
              "fuchsia"
            ]
          ]
        },
        {
          "result": "pink_sunset",
          "parents": [
            [
              "blush",
              "blush"
            ]
          ]
        },
        {
          "result": "sunset",
          "parents": [
            [
              "yellow",
              "blush"
            ]
          ]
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
          ]
        },
        {
          "result": "cream",
          "parents": [
            [
              "white",
              "orange"
            ]
          ]
        },
        {
          "result": "sky_blue",
          "parents": [
            [
              "white",
              "cream"
            ]
          ]
        },
        {
          "result": "frostwhite",
          "parents": [
            [
              "white",
              "sky_blue"
            ]
          ]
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
  ]
};
