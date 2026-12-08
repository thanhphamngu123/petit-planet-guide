// Auto-synced fallback for file:/// mode. Primary source: data.json
window.PETIT_PLANET_DATA = {
  "meta": {
    "game": "Petit Planet",
    "version": "2.0 macOS Edition (Full Database)",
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
      "img": "assets/recipes/aromatic-fruit-tea.webp",
      "viName": "Trà Trái Cây Thơm Phức"
    },
    {
      "name": "Baked Rice Pudding",
      "type": "Dessert",
      "ingredients": "Rice + Milk",
      "station": "Oven",
      "strength": 35,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/baked-rice-pudding.webp",
      "viName": "Pudding Gạo Nướng"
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
      "img": "assets/recipes/blissful-floral-and-fruit-tea.webp",
      "viName": "Trà Hoa & Quả An Nhiên"
    },
    {
      "name": "Carrot & Meat Stew",
      "type": "Mixed · Stew",
      "ingredients": "Plump Carrot / Strange Carrot [Rare] + Meat",
      "station": "Cooking Pot",
      "strength": 50,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/carrot-and-meat-stew.webp",
      "viName": "Thịt Hầm Cà Rốt"
    },
    {
      "name": "Catch of the Day Soup",
      "type": "Meat · Soup",
      "ingredients": "Fish + Fish",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/catch-of-the-day-soup.webp",
      "viName": "Súp Cá Theo Mùa"
    },
    {
      "name": "Cloud-Froth Wheat Milk",
      "type": "Drink",
      "ingredients": "Grain [Rare] + Milk",
      "station": "Blender",
      "strength": 50,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/cloud-froth-wheat-milk.webp",
      "viName": "Sữa Lúa Mạch Bọt Mịn"
    },
    {
      "name": "Country-Style Congee",
      "type": "Veggie · Main Dish",
      "ingredients": "Vegetable + Grain",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/country-style-congee.webp",
      "viName": "Cháo Đồng Quê"
    },
    {
      "name": "Crab & Clam Stir-Fry",
      "type": "Meat · Stir-Fry",
      "ingredients": "Crab / Hermit Crab (Type) + Shellfish",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/crab-and-clam-stir-fry.webp",
      "viName": "Cua Xào Sò"
    },
    {
      "name": "Dazzling Juice",
      "type": "Drink",
      "ingredients": "Fruit + Fruit",
      "station": "Blender",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/dazzling-juice.webp",
      "viName": "Nước Ép Rực Rỡ"
    },
    {
      "name": "Dreamy Blend",
      "type": "Drink",
      "ingredients": "Produce / Meat (Type) [Stellar] + Produce / Meat (Type)",
      "station": "Blender",
      "strength": 100,
      "effect": "Power Spread II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-blend.webp",
      "viName": "Đồ Uống Thập Cẩm Mộng Ảo"
    },
    {
      "name": "Dreamy Claypot Medley",
      "type": "Mixed · Stew",
      "ingredients": "Produce / Meat (Type) [Stellar] + Produce / Meat (Type)",
      "station": "Cooking Pot",
      "strength": 110,
      "effect": "Lightfoot II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-claypot-medley.webp",
      "viName": "Thố Hầm Thập Cẩm Mộng Ảo"
    },
    {
      "name": "Dreamy Mixed Grill",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Produce / Meat (Type) [Stellar] + Produce / Meat (Type)",
      "station": "Oven",
      "strength": 110,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-mixed-grill.webp",
      "viName": "Xiên Nướng Thập Cẩm Mộng Ảo"
    },
    {
      "name": "Fish Baked Clay Pot Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Fish + Grain",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/fish-baked-clay-pot-rice.webp",
      "viName": "Cơm Niêu Cá Nướng"
    },
    {
      "name": "Forager's Salad",
      "type": "Veggie · Main Dish",
      "ingredients": "Fruit / Flower + Mushroom",
      "station": "Cooking Pot",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/foragers-salad.webp",
      "viName": "Salad Tự Nhiên"
    },
    {
      "name": "Four Seasons Soup",
      "type": "Veggie · Soup",
      "ingredients": "Fruit [Rare] + Vegetable",
      "station": "Cooking Pot",
      "strength": 50,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/four-seasons-soup.webp",
      "viName": "Canh Rau Quả Bốn Mùa"
    },
    {
      "name": "Fruit & Veggie Juice",
      "type": "Drink",
      "ingredients": "Fruit + Vegetable",
      "station": "Blender",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/fruit-and-veggie-juice.webp",
      "viName": "Nước Ép Rau Quả Xanh"
    },
    {
      "name": "Fruit-Crusted Baked Fish",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Fruit + Saltwater Fish",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/fruit-crusted-baked-fish.webp",
      "viName": "Cá Nướng Phủ Trái Cây Giòn"
    },
    {
      "name": "Fruit-Infused Fish Stew",
      "type": "Mixed · Stew",
      "ingredients": "Fruit + Fish [Rare]",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/fruit-infused-fish-stew.webp",
      "viName": "Cá Hầm Củ Quả"
    },
    {
      "name": "Fruity Seafood Laksa",
      "type": "Mixed · Stir-Fry",
      "ingredients": "Fruit + Seafood",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "",
      "viName": "Laksa Hải Sản Trái Cây Tươi"
    },
    {
      "name": "Full Sail Shrimp & Fish Soup",
      "type": "Meat · Soup",
      "ingredients": "Saltwater Fish + Shrimp",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/full-sail-shrimp-and-fish-soup.webp",
      "viName": "Súp Tôm Cá Đẹp Trai"
    },
    {
      "name": "Grain Porridge",
      "type": "Veggie · Main Dish",
      "ingredients": "Grain + Grain",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/grain-porridge.webp",
      "viName": "Cháo Ngũ Cốc"
    },
    {
      "name": "Grilled Fish & Veggies",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Freshwater Fish + Vegetable",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/grilled-fish-and-veggies.webp",
      "viName": "Cá Nướng Rau Củ"
    },
    {
      "name": "Homestyle Blend",
      "type": "Drink",
      "ingredients": "Produce / Meat (Type) + Produce / Meat (Type)",
      "station": "Blender",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/homestyle-blend.webp",
      "viName": "Đồ Uống Thập Cẩm Gia Đình"
    },
    {
      "name": "Homestyle Claypot Medley",
      "type": "Mixed · Stew",
      "ingredients": "Produce / Meat (Type) + Produce / Meat (Type)",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/homestyle-claypot-medley.webp",
      "viName": "Thố Hầm Thập Cẩm Gia Đình"
    },
    {
      "name": "Homestyle Mixed Grill",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Produce / Meat (Type) + Produce / Meat (Type)",
      "station": "Oven",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/homestyle-mixed-grill.webp",
      "viName": "Xiên Nướng Thập Cẩm Gia Đình"
    },
    {
      "name": "Mushroom & Fish Broth",
      "type": "Mixed · Soup",
      "ingredients": "Mushroom + Fish",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/mushroom-and-fish-broth.webp",
      "viName": "Canh Cá Nấm"
    },
    {
      "name": "Mushroom Soup",
      "type": "Veggie · Soup",
      "ingredients": "Mushroom + Mushroom",
      "station": "Cooking Pot",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/mushroom-soup.webp",
      "viName": "Canh Nấm"
    },
    {
      "name": "Mushroom, Fruit & Veggie Skewers",
      "type": "Veggie · Grilled Dish",
      "ingredients": "Mushroom + Vegetable",
      "station": "Oven",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/mushroom-fruit-and-veggie-skewers.webp",
      "viName": "Xiên Nướng Nấm Rau Củ Quả"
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
      "img": "assets/recipes/rare-blend.webp",
      "viName": "Đồ Uống Thập Cẩm Hiếm"
    },
    {
      "name": "Rare Claypot Medley",
      "type": "Mixed · Stew",
      "ingredients": "Produce / Meat (Type) [Rare] + Produce / Meat (Type)",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/rare-claypot-medley.webp",
      "viName": "Thố Hầm Thập Cẩm Hiếm"
    },
    {
      "name": "Rare Mixed Grill",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Produce / Meat (Type) [Rare] + Produce / Meat (Type)",
      "station": "Oven",
      "strength": 70,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/rare-mixed-grill.webp",
      "viName": "Xiên Nướng Thập Cẩm Hiếm"
    },
    {
      "name": "Sea Urchin Lobster Bisque",
      "type": "Meat · Soup",
      "ingredients": "Sea Urchin (Type) + Lobster",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/sea-urchin-lobster-bisque.webp",
      "viName": "Súp Nhum Biển Tôm Hùm"
    },
    {
      "name": "Seafood Clay Pot Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Seafood [Rare] + Grain",
      "station": "Oven",
      "strength": 70,
      "effect": "Lightfoot I",
      "lovedBy": "",
      "img": "assets/recipes/seafood-clay-pot-rice.webp",
      "viName": "Cơm Hải Sản Đút Lò"
    },
    {
      "name": "Seafood Combo Noodle Soup",
      "type": "Mixed · Main Dish",
      "ingredients": "Seafood [Rare] + Wheat",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Lightfoot I",
      "lovedBy": "",
      "img": "assets/recipes/seafood-combo-noodle-soup.webp",
      "viName": "Mì Nước Hải Sản Thập Cẩm"
    },
    {
      "name": "Seafood Congee",
      "type": "Mixed · Main Dish",
      "ingredients": "Seafood + Grain",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/seafood-congee.webp",
      "viName": "Cháo Hải Sản"
    },
    {
      "name": "Shellfish Congee",
      "type": "Mixed · Main Dish",
      "ingredients": "Shellfish + Grain",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/shellfish-congee.webp",
      "viName": "Cháo Sò Ốc"
    },
    {
      "name": "Sizzling Mixed Fruit Skewers",
      "type": "Veggie · Grilled Dish",
      "ingredients": "Fruit + Fruit",
      "station": "Oven",
      "strength": 30,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/sizzling-mixed-fruit-skewers.webp",
      "viName": "Xiên Nướng Sốt Đậm Vị Hoa Quả"
    },
    {
      "name": "Spring Noodle Soup",
      "type": "Veggie · Main Dish",
      "ingredients": "Wheat + Wheat",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/spring-noodle-soup.webp",
      "viName": "Mì Nước Nắng Ấm"
    },
    {
      "name": "Steamed Seafood",
      "type": "Meat · Stew",
      "ingredients": "Seafood + Seafood",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/steamed-seafood.webp",
      "viName": "Hải Sản Hấp"
    },
    {
      "name": "Tomato Braised Fish",
      "type": "Mixed · Stir-Fry",
      "ingredients": "Tomato + Freshwater Fish",
      "station": "Cooking Pot",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/tomato-braised-fish.webp",
      "viName": "Cá Om Cà Chua"
    },
    {
      "name": "Tomato Lobster Bisque",
      "type": "Mixed · Soup",
      "ingredients": "Tomato + Lobster",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/tomato-lobster-bisque.webp",
      "viName": "Súp Tôm Hùm Cà Chua"
    },
    {
      "name": "Veggie Rice Yogurt",
      "type": "Drink",
      "ingredients": "Rice + Vegetable",
      "station": "Blender",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/veggie-rice-yogurt.webp",
      "viName": "Sữa Chua Gạo Rau Xanh"
    },
    {
      "name": "Veggie Soba",
      "type": "Veggie · Main Dish",
      "ingredients": "Wheat + Vegetable",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/veggie-soba.webp",
      "viName": "Mì Soba Rau Củ"
    },
    {
      "name": "Veggie Stir-Fry",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Vegetable + Vegetable",
      "station": "Cooking Pot",
      "strength": 40,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/veggie-stir-fry.webp",
      "viName": "Rau Xào"
    },
    {
      "name": "Wheat Cake",
      "type": "Dessert",
      "ingredients": "Grain + Egg",
      "station": "Oven",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/wheat-cake.webp",
      "viName": "Bánh Lúa Mì Nướng"
    },
    {
      "name": "Bamboo Apple Slushie",
      "type": "Dessert",
      "ingredients": "Bamboo Shoot + Fruit [Rare]",
      "station": "Cooking Pot",
      "strength": 60,
      "effect": "Mighty Strike I",
      "lovedBy": "Yunguo",
      "img": "assets/recipes/bamboo-apple-slushie.webp",
      "viName": "Đá Xay Táo Tre"
    },
    {
      "name": "BBQ Meatshrooms",
      "type": "Mixed · Fried Food",
      "ingredients": "Mushroom + Seafood [Rare]",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Mighty Strike II",
      "lovedBy": "Rebella",
      "img": "assets/recipes/bbq-meatshrooms.webp",
      "viName": "Nấm Thịt Nướng BBQ"
    },
    {
      "name": "Blueberry Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Blue Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/blueberry-peach-bun.webp",
      "viName": "Bánh Bao Đào Việt Quất"
    },
    {
      "name": "Campfire-Grilled Fish",
      "type": "Meat · Grilled Dish",
      "ingredients": "Fish [Rare] + Fish",
      "station": "Oven",
      "strength": 90,
      "effect": "Angler's Strength II",
      "lovedBy": "",
      "img": "assets/recipes/campfire-grilled-fish.webp",
      "viName": "Cá Nướng Lửa Trại"
    },
    {
      "name": "Carapulcra Stew",
      "type": "Meat · Stew",
      "ingredients": "Meat (Type) [Rare] + Grain",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Quick Tilling II",
      "lovedBy": "Harpeno",
      "img": "assets/recipes/carapulcra-stew.webp",
      "viName": "Carapulcra Hầm"
    },
    {
      "name": "Caterpillar Fungus Herbal Remedy",
      "type": "Veggie · Stew",
      "ingredients": "Mushroom + Bamboo Shoot + Vegetable [Rare]",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "Dorjelang",
      "img": "assets/recipes/caterpillar-fungus-herbal-remedy.webp",
      "viName": "Thang Dược Đông Trùng Hạ Thảo"
    },
    {
      "name": "Citrus Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Yellow Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/citrus-peach-bun.webp",
      "viName": "Bánh Bao Đào Hương Cam"
    },
    {
      "name": "Cloudlet Cookies",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Milk",
      "station": "Oven",
      "strength": 70,
      "effect": "",
      "lovedBy": "Medowlyn",
      "img": "assets/recipes/cloudlet-cookies.webp",
      "viName": "Bánh Quy Đám Mây"
    },
    {
      "name": "Crimson Tassel Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Red Fruit",
      "station": "Oven",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/crimson-tassel-peach-bun.webp",
      "viName": "Bánh Bao Đào Tua Đỏ"
    },
    {
      "name": "Di San Xian",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Potato + Plump Eggplant / Strange Eggplant [Rare] + Pepper",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Power Spread I",
      "lovedBy": "Heyu",
      "img": "assets/recipes/di-san-xian.webp",
      "viName": "Địa Tam Tiên"
    },
    {
      "name": "Fruit Fiesta Donut",
      "type": "Dessert",
      "ingredients": "Wheat + Fruit [Rare]",
      "station": "Oven",
      "strength": 80,
      "effect": "",
      "lovedBy": "Tika",
      "img": "assets/recipes/fruit-fiesta-donut.webp",
      "viName": "Donut Bạch Quả"
    },
    {
      "name": "Kabuto Rice Bun",
      "type": "Dessert",
      "ingredients": "Plump Rice / Strange Rice [Rare] + Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Mighty Strike I",
      "lovedBy": "Isaki",
      "img": "assets/recipes/kabuto-rice-bun.webp",
      "viName": "Bánh Gạo Kabuto"
    },
    {
      "name": "Pandan Peach Bun",
      "type": "Dessert",
      "ingredients": "Plump Wheat / Strange Wheat [Rare] + Green Fruit",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Quick Tilling I",
      "lovedBy": "",
      "img": "assets/recipes/pandan-peach-bun.webp",
      "viName": "Bánh Bao Đào Lá Dứa"
    },
    {
      "name": "Waffle Fruit Tea",
      "type": "Drink",
      "ingredients": "Wheat + Fruit",
      "station": "Cooking Pot",
      "strength": 35,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/waffle-fruit-tea.webp",
      "viName": "Trà Trái Cây Bánh Ngọt"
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
      "img": "assets/recipes/chilled-fruit-noodles.webp",
      "viName": "Mì Trái Cây Mát Lạnh"
    },
    {
      "name": "Cream Cheese Garlic Bun",
      "type": "Dessert",
      "ingredients": "Plump Garlic / Strange Garlic [Rare] + Grain + Milk",
      "station": "Oven",
      "strength": 50,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/cream-cheese-garlic-bun.webp",
      "viName": "Bánh Mì Sữa Tỏi Nhân Chảy"
    },
    {
      "name": "Crystal-Glazed Fish with Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Freshwater Fish [Rare] + Rice + Vegetable",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Angler's Strength II",
      "lovedBy": "",
      "img": "assets/recipes/crystal-glazed-fish-with-rice.webp",
      "viName": "Cơm Cá Sốt Pha Lê"
    },
    {
      "name": "Dreamy Fish Trio",
      "type": "Mixed · Fried Food",
      "ingredients": "Saltwater Fish [Stellar] + Mushroom + Tomato",
      "station": "Cooking Pot",
      "strength": 130,
      "effect": "Angler's Strength III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-fish-trio.webp",
      "viName": "Cá Tam Tiên Vượt Biển Mộng Ảo"
    },
    {
      "name": "Dreamy Garden's Bounty Feast",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Bamboo Shoot + Vegetable [Stellar] + Flower",
      "station": "Cooking Pot",
      "strength": 120,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-gardens-bounty-feast.webp",
      "viName": "Tiệc Rau Gấm Vóc Mộng Ảo"
    },
    {
      "name": "Dreamy Miracle Garlic Lobster",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Lobster [Stellar] + Vegetable + Garlic + Shellfish",
      "station": "Oven",
      "strength": 140,
      "effect": "Lightfoot III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-miracle-garlic-lobster.webp",
      "viName": "Tôm Hùm Tỏi Kỳ Tích Mộng Ảo"
    },
    {
      "name": "Dreamy Ruby & Emerald Fish Feast",
      "type": "Mixed · Stew",
      "ingredients": "Freshwater Fish [Stellar] + Green Vegetable + Red Vegetable",
      "station": "Cooking Pot",
      "strength": 140,
      "effect": "Angler's Strength III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-ruby-and-emerald-fish-feast.webp",
      "viName": "Tiệc Cá Cao Cấp Song Sắc Mộng Ảo"
    },
    {
      "name": "Field & Orchard Salad",
      "type": "Veggie · Main Dish",
      "ingredients": "Yellow Fruit + Green Fruit + Red Fruit",
      "station": "Cooking Pot",
      "strength": 60,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/field-and-orchard-salad.webp",
      "viName": "Salad Rau Củ"
    },
    {
      "name": "Floral Melon Pie",
      "type": "Dessert",
      "ingredients": "Plump Melon / Strange Melon [Rare] + Wheat + Flower",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/floral-melon-pie.webp",
      "viName": "Bánh Pie Dưa Lưới Hương Hoa"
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
      "img": "assets/recipes/fruity-wheat-milk.webp",
      "viName": "Sữa Lúa Mạch Trái Cây"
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
      "img": "assets/recipes/hearty-fish-and-veggie-ramen.webp",
      "viName": "Mì Ramen Cá Rau Củ Lớn"
    },
    {
      "name": "Hexian Fruity Rice Drink",
      "type": "Drink",
      "ingredients": "Rice + Apple + Plum",
      "station": "Blender",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/hexian-fruity-rice-drink.webp",
      "viName": "Nước Gạo Trái Cây Hexia"
    },
    {
      "name": "Hexian Rice & Wheat Milk",
      "type": "Drink",
      "ingredients": "Wheat + Rice + Milk",
      "station": "Blender",
      "strength": 45,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/hexian-rice-and-wheat-milk.webp",
      "viName": "Sữa Gạo Lúa Mạch Hexia"
    },
    {
      "name": "Jumbo Fish Temaki",
      "type": "Mixed · Main Dish",
      "ingredients": "Saltwater Fish + Vegetable + Plump Rice / Strange Rice [Rare]",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/jumbo-fish-temaki.webp",
      "viName": "Temaki Cá Nắm Lớn"
    },
    {
      "name": "Prime Veggie Wheat Blend",
      "type": "Drink",
      "ingredients": "Wheat + Vegetable [Rare] + Wheat",
      "station": "Blender",
      "strength": 70,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/prime-veggie-wheat-blend.webp",
      "viName": "Thức Uống Lúa Mạch Rau Củ Thượng Hạng"
    },
    {
      "name": "Rare Crab & Spring Bamboo Broth",
      "type": "Mixed · Soup",
      "ingredients": "Crab [Rare] + Bamboo Shoot + Bamboo Shoot",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/rare-crab-and-spring-bamboo-broth.webp",
      "viName": "Canh Cua Quý Hầm Măng"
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
      "img": "assets/recipes/seared-seafood-platter.webp",
      "viName": "Cá Tôm Sò Nướng"
    },
    {
      "name": "Seaside Skewers",
      "type": "Mixed · Grilled Dish",
      "ingredients": "Seafood [Rare] + Fruit + Meat",
      "station": "Oven",
      "strength": 70,
      "effect": "Lightfoot I",
      "lovedBy": "",
      "img": "assets/recipes/seaside-skewers.webp",
      "viName": "Xiên Nướng Phong Cách Bờ Biển"
    },
    {
      "name": "Shrimp & Fish Tempura",
      "type": "Meat · Fried Food",
      "ingredients": "Fish + Grain + Shrimp / Lobster [Rare]",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/shrimp-and-fish-tempura.webp",
      "viName": "Tempura Tôm Cá"
    },
    {
      "name": "Spicy Lobster Soup",
      "type": "Mixed · Stew",
      "ingredients": "Fruit + Pepper + Lobster [Rare]",
      "station": "Cooking Pot",
      "strength": 90,
      "effect": "Lightfoot II",
      "lovedBy": "",
      "img": "assets/recipes/spicy-lobster-soup.webp",
      "viName": "Tôm Hùm Cay Vượt Biển"
    },
    {
      "name": "Spicy Smash-atouille Rice",
      "type": "Veggie · Stir-Fry",
      "ingredients": "Plump Eggplant / Strange Eggplant [Rare] + Pepper + Rice",
      "station": "Cooking Pot",
      "strength": 70,
      "effect": "Power Spread I",
      "lovedBy": "",
      "img": "assets/recipes/spicy-smash-atouille-rice.webp",
      "viName": "Cơm Cà Tím Giã Cay"
    },
    {
      "name": "Steamed Rice Cake",
      "type": "Dessert",
      "ingredients": "Grain + Rice + Milk",
      "station": "Oven",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/steamed-rice-cake.webp",
      "viName": "Bánh Gạo Thơm"
    },
    {
      "name": "Strawberry Shortcake",
      "type": "Dessert",
      "ingredients": "Milk + Wheat + Strawberry",
      "station": "Oven",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/strawberry-shortcake.webp",
      "viName": "Bánh Kem Sữa Dâu Tây"
    },
    {
      "name": "Taffean Fruit Blend",
      "type": "Drink",
      "ingredients": "Cactus Fruit + Avocado + Mango",
      "station": "Blender",
      "strength": 40,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/taffean-fruit-blend.webp",
      "viName": "Một Ly Quả Taffeh"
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
      "img": "assets/recipes/urchin-shell-steamed-egg.webp",
      "viName": "Trứng Hấp Nhum Biển Nồi Gai"
    },
    {
      "name": "Vibrant Veggie Juice",
      "type": "Drink",
      "ingredients": "Red Fruit + Green Vegetable + Yellow Fruit",
      "station": "Blender",
      "strength": 50,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/vibrant-veggie-juice.webp",
      "viName": "Nước Ép Rau Củ Cầu Vồng"
    },
    {
      "name": "Dreamy Coast Seafood Feast",
      "type": "Mixed · Stir-Fry",
      "ingredients": "Shrimp [Stellar] + Fish + Vegetable + Mushroom",
      "station": "Cooking Pot",
      "strength": 170,
      "effect": "Lightfoot III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-coast-seafood-feast.webp",
      "viName": "Tiệc Tôm Cá Bờ Biển Mộng Ảo"
    },
    {
      "name": "Dreamy Fresh-Catch Sushi",
      "type": "Mixed · Main Dish",
      "ingredients": "Fish [Stellar] + Rice + Rice + Vegetable",
      "station": "Cooking Pot",
      "strength": 180,
      "effect": "Angler's Strength III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-fresh-catch-sushi.webp",
      "viName": "Sushi Cá Tươi Mộng Ảo"
    },
    {
      "name": "Dreamy Golden Fried Rice",
      "type": "Mixed · Main Dish",
      "ingredients": "Meat + Egg + Vegetable + Dreamcrown Rice [Stellar]",
      "station": "Cooking Pot",
      "strength": 150,
      "effect": "Quick Tilling III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-golden-fried-rice.webp",
      "viName": "Cơm Kim Ngọc Mãn Đường Mộng Ảo"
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
      "img": "assets/recipes/dreamy-shellfish-and-seafood-platter.webp",
      "viName": "Hải Sản Hầm Sò Biển Mộng Ảo"
    },
    {
      "name": "Dreamy Stargazy Blueberry Pie",
      "type": "Dessert",
      "ingredients": "Fish + Wheat + Shellfish + Dreamcrown Blueberry [Stellar]",
      "station": "Oven",
      "strength": 170,
      "effect": "Mighty Strike III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-stargazy-blueberry-pie.webp",
      "viName": "Bánh Pie Việt Quất Sao Lãng Du Mộng Ảo"
    },
    {
      "name": "Dreamy Strawberry Shortcake",
      "type": "Dessert",
      "ingredients": "Milk + Milk + Wheat + Dreamcrown Strawberry [Stellar]",
      "station": "Oven",
      "strength": 130,
      "effect": "Mighty Strike III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-strawberry-shortcake.webp",
      "viName": "Bánh Kem Sữa Dâu Tây Mộng Ảo"
    },
    {
      "name": "Dreamy Tomato Noodle Soup",
      "type": "Veggie · Main Dish",
      "ingredients": "Garlic + Wheat + Milk + Dreamcrown Tomato [Stellar]",
      "station": "Cooking Pot",
      "strength": 150,
      "effect": "Quick Tilling III",
      "lovedBy": "",
      "img": "assets/recipes/dreamy-tomato-noodle-soup.webp",
      "viName": "Mì Súp Cà Chua Mộng Ảo"
    },
    {
      "name": "Fruity Rice Cake Trio",
      "type": "Dessert",
      "ingredients": "Plump Rice / Strange Rice [Rare] + Green Fruit + Red Fruit + Yellow Fruit",
      "station": "Oven",
      "strength": 100,
      "effect": "Power Spread II",
      "lovedBy": "",
      "img": "assets/recipes/fruity-rice-cake-trio.webp",
      "viName": "Bánh Gạo Trái Cây Ba Màu"
    },
    {
      "name": "Granny's Veggie Fried Rice",
      "type": "Veggie · Main Dish",
      "ingredients": "Carrot + Tomato + Cabbage + Grain [Stellar]",
      "station": "Cooking Pot",
      "strength": 160,
      "effect": "Quick Tilling III",
      "lovedBy": "Yunguo",
      "img": "assets/recipes/grannys-veggie-fried-rice.webp",
      "viName": "Cơm Chiên Rau Củ Bà Nấu"
    },
    {
      "name": "Rainbow Fruit Rice Bowl",
      "type": "Veggie · Main Dish",
      "ingredients": "Yellow Fruit + Green Fruit + Red Fruit + Grain [Rare]",
      "station": "Cooking Pot",
      "strength": 110,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/rainbow-fruit-rice-bowl.webp",
      "viName": "Cơm Trái Cây Cầu Vồng"
    },
    {
      "name": "Rice Cake Noodles with Veggies & Mushrooms",
      "type": "Veggie · Main Dish",
      "ingredients": "Wheat + Rice + Mushroom + Vegetable",
      "station": "Cooking Pot",
      "strength": 80,
      "effect": "Mighty Strike I",
      "lovedBy": "",
      "img": "assets/recipes/rice-cake-noodles-with-veggies-and-mushrooms.webp",
      "viName": "Mì Bánh Gạo Rau Nấm"
    },
    {
      "name": "Seasonal Veggie BBQ Party",
      "type": "Veggie · Grilled Dish",
      "ingredients": "Plump Potato / Strange Potato [Rare] + Plump Tomato / Strange Tomato [Rare] + Plump Carrot / Strange Carrot [Rare] + Plump Cucumber / Strange Cucumber [Rare]",
      "station": "Oven",
      "strength": 100,
      "effect": "Quick Tilling II",
      "lovedBy": "",
      "img": "assets/recipes/seasonal-veggie-bbq-party.webp",
      "viName": "Tiệc Xiên Nướng Rau Củ"
    },
    {
      "name": "Tricolor Veggie Rice Bake",
      "type": "Veggie · Main Dish",
      "ingredients": "Grain [Rare] + Green Vegetable + Red Vegetable + Yellow Vegetable",
      "station": "Oven",
      "strength": 110,
      "effect": "Power Spread II",
      "lovedBy": "",
      "img": "assets/recipes/tricolor-veggie-rice-bake.webp",
      "viName": "Cơm Đút Lò Rau Củ Ba Màu"
    },
    {
      "name": "Fried Fish & Tomato Pizza",
      "type": "Mixed · Main Dish",
      "ingredients": "Tomato + Fish + Wheat",
      "station": "Oven",
      "strength": 60,
      "effect": "Angler's Strength I",
      "lovedBy": "",
      "img": "assets/recipes/fried-fish-and-tomato-pizza.webp",
      "viName": "Pizza Cá Chiên Cà Chua"
    },
    {
      "name": "Miracle Feast Barrel Punch",
      "type": "Miracle Feast · Drink",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-barrel-punch.webp",
      "viName": "Thùng Giải Khát Đại Tiệc Kỳ Tích"
    },
    {
      "name": "Miracle Feast Blazing Stir-Fry",
      "type": "Miracle Feast · Stir-Fry",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-blazing-stir-fry.webp",
      "viName": "Đại Tiệc Kỳ Tích - Món Xào Cực Hỏa"
    },
    {
      "name": "Miracle Feast Bountiful Rice",
      "type": "Miracle Feast · Main Dish",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-bountiful-rice.webp",
      "viName": "Đại Tiệc Kỳ Tích - Cơm Phong Niên"
    },
    {
      "name": "Miracle Feast Claypot Soup",
      "type": "Miracle Feast · Soup",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-claypot-soup.webp",
      "viName": "Đại Tiệc Kỳ Tích - Canh Thố"
    },
    {
      "name": "Miracle Feast Dessert Tower",
      "type": "Miracle Feast · Dessert",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-dessert-tower.webp",
      "viName": "Đại Tiệc Kỳ Tích - Tháp Tráng Miệng"
    },
    {
      "name": "Miracle Feast Golden Fry Bowl",
      "type": "Miracle Feast · Fried Food",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-golden-fry-bowl.webp",
      "viName": "Đại Tiệc Kỳ Tích - Tô Xiên Chiên"
    },
    {
      "name": "Miracle Feast Mega Skewer",
      "type": "Miracle Feast · Grilled Dish",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-mega-skewer.webp",
      "viName": "Đại Tiệc Kỳ Tích - Xiên Nướng Lớn"
    },
    {
      "name": "Miracle Feast Stew",
      "type": "Miracle Feast · Stew",
      "ingredients": "Pending in-game",
      "station": "Pending in-game",
      "strength": 180,
      "effect": "",
      "lovedBy": "",
      "img": "assets/recipes/miracle-feast-stew.webp",
      "viName": "Đại Tiệc Kỳ Tích - Nồi Hầm Lớn"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Đổng Cờ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Mó Cát",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 197 · ★★ 217 · ★★★ 256"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Chim Trắng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Đuối Bướm Đuôi Hoa",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 177 · ★★ 195 · ★★★ 230",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước, Đảo Đường Đi, Đảo Sóng Tuyết, Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Nẻ Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 44 · ★★ 48 · ★★★ 57",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước, Đảo Đường Đi, Đảo Sóng Tuyết, Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Blanquillo Sọc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 31 · ★★ 34 · ★★★ 40",
      "islets": "Đảo Lửa Đêm, Đảo Sóng Tuyết, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Mặt Trăng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 189 · ★★ 208 · ★★★ 246"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Thiên Thần Hoàng Đế",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Đù Vàng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước, Đảo Đường Đi, Đảo Sóng Tuyết, Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Mòi",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 15 · ★★ 17 · ★★★ 19"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Thia Hồng",
      "distribution": "Hexia",
      "starPrice": "★ 45 · ★★ 50 · ★★★ 58"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Thần Tiên Xinh Đẹp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 189 · ★★ 208 · ★★★ 246"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Thiên Thần Vằn Xanh",
      "distribution": "Hexia",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Chinook",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 14 · ★★ 15 · ★★★ 18"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Lù Đù Vàng Nhỏ",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Vẹt Chấm Xanh",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bàng Chài Ngực Đỏ",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 40 · ★★ 44 · ★★★ 52",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Thiên Thần Hoàng Gia",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Đuối Da Báo",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 122 · ★★ 134 · ★★★ 159",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Đuôi Gai Vây Xanh",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 44 · ★★ 48 · ★★★ 57",
      "islets": "Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Cơm",
      "distribution": "Taffeh",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Mú Đốm",
      "distribution": "Taffeh",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bàng Chài Bốn Sọc",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Ngừ Vây Vàng",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234",
      "islets": "Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Vẹt Cầu Vồng",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 168 · ★★ 185 · ★★★ 218"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Đuối Đuôi Roi",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234",
      "islets": "Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bò Hòm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Măng Sữa",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Hề",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước, Đảo Đường Đi, Đảo Sóng Tuyết, Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Dìa Hai Sọc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 40 · ★★ 44 · ★★★ 52",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước, Đảo Đường Đi, Đảo Sóng Tuyết, Đảo Bến Cảng, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Ngừ Vây Xanh",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 185 · ★★ 204 · ★★★ 240"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Thia Hoàng Gia",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234",
      "islets": "Đảo Lửa Đêm, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bơn Sao",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 14 · ★★ 15 · ★★★ 18"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Thần Tiên Vân Cung",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 17 · ★★ 19 · ★★★ 22"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bơn Răng To",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 14 · ★★ 15 · ★★★ 18"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bơn Sọc Sừng",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bàng Chài Tiên Ngũ Sắc",
      "distribution": "Hexia",
      "starPrice": "★ 206 · ★★ 227 · ★★★ 268"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Tuyết",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 43 · ★★ 47 · ★★★ 56"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bàng Chài Cỏ Biển",
      "distribution": "Taffeh",
      "starPrice": "★ 184 · ★★ 202 · ★★★ 239"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Tráp Chân Vàng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 15 · ★★ 17 · ★★★ 19"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Thái Dương",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 182 · ★★ 200 · ★★★ 237"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Nóc Hổ",
      "distribution": "Hexia",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Lịch Hoa To",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 34 · ★★ 37 · ★★★ 44"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bò Đuôi Hồng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Mú Cọp",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 20 · ★★ 22 · ★★★ 26",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Thia Xanh Cánh Vàng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Đuối Đốm Đen",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 190 · ★★ 209 · ★★★ 247",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bơn Công",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 166 · ★★ 183 · ★★★ 216",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Ngừ Lưng Sẫm",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Bàng Chài Đầu Cừu Vàng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 192 · ★★ 211 · ★★★ 250",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Thiên Thần Bạc Hà Đỏ",
      "distribution": "Hexia",
      "starPrice": "★ 190 · ★★ 209 · ★★★ 247"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bướm Vàng",
      "distribution": "Taffeh",
      "starPrice": "★ 156 · ★★ 172 · ★★★ 203"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Mú Vân Hoàng Đế",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 162 · ★★ 178 · ★★★ 211"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Răng Chó Vảy Nhỏ",
      "distribution": "Taffeh",
      "starPrice": "★ 34 · ★★ 37 · ★★★ 44"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Đuối Đỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Mú Đỏ Sao Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Vua",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bò Sườn Vàng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 39 · ★★ 43 · ★★★ 51",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Thia Hai Màu",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bơn Báo",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Lưỡi Trâu Hoa Báo",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 41 · ★★ 45 · ★★★ 53",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Đuối Đốm Xanh",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Đường Đi, Đảo Sóng Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Thia Đồng Tiền Sọc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Quả Thông Vàng",
      "distribution": "Hexia",
      "starPrice": "★ 30 · ★★ 33 · ★★★ 39"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Ánh Nến",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 44 · ★★ 48 · ★★★ 57"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Mó Chuối",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Bò Da",
      "distribution": "Taffeh",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Trắm Cỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 14 · ★★ 15 · ★★★ 18"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Muỗi",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 15 · ★★ 17 · ★★★ 19"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Mặt Trời",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47",
      "islets": "Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ và 6 đảo khác"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Trắm Đen",
      "distribution": "Hexia",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Vược Bóng Tối",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 39 · ★★ 43 · ★★★ 51",
      "islets": "Đảo Đêm Rừng Tre, Đảo Sóng Tuyết, Đảo Bờ Đêm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Đỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 130 · ★★ 143 · ★★★ 169",
      "islets": "Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ và 6 đảo khác"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Rô Phi",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 14 · ★★ 15 · ★★★ 18"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Diêu Hồng",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Bỗng",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 41 · ★★ 45 · ★★★ 53",
      "islets": "Đảo Đêm Rừng Tre, Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Hổ",
      "distribution": "Taffeh",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Pacu Bạo Chúa",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 183 · ★★ 201 · ★★★ 238",
      "islets": "Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Thác Cao, Đảo Gai Xương Rồng, Đảo Bình Gốm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Chép Mõm Móc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bươm Ngũ Sắc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Bơn Nước Ngọt",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 146 · ★★ 161 · ★★★ 190"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Lóc Suối",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 160 · ★★ 176 · ★★★ 208",
      "islets": "Đảo Đêm Rừng Tre, Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Quế Đốm Đỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Đêm Rừng Tre, Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước, Đảo Dâu Tuyết, Đảo Suối Tuyết và 10 đảo khác"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Chạch Hoa",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43",
      "islets": "Đảo Đêm Rừng Tre, Đảo Sóng Tuyết, Đảo Bờ Đêm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Ali Vàng Đen",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Tetra Bảy Màu",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Vườn Trái Cây, Đảo Thác Cao, Đảo Gai Xương Rồng, Đảo Bình Gốm"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Tetra Độc Dược",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 161 · ★★ 177 · ★★★ 209",
      "islets": "Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Thác Cao, Đảo Gai Xương Rồng, Đảo Bình Gốm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Hải Tượng Long",
      "distribution": "Taffeh",
      "starPrice": "★ 153 · ★★ 168 · ★★★ 199"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Diếc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 17 · ★★ 19 · ★★★ 22"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Smelt Ao",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Chum",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Ngần",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Garra",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 20 · ★★ 22 · ★★★ 26",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Ngân Long",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 152 · ★★ 167 · ★★★ 198",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Đuối Nước Ngọt Khổng Lồ",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 173 · ★★ 190 · ★★★ 225",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Ngựa Vằn",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 43 · ★★ 47 · ★★★ 56"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Pike Đốm Trắng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 174 · ★★ 191 · ★★★ 226",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Pike Đốm Đen",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 191 · ★★ 210 · ★★★ 248",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Pacu Bạc",
      "distribution": "Taffeh",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Chạch Kẹo Đốm",
      "distribution": "Hexia",
      "starPrice": "★ 39 · ★★ 43 · ★★★ 51"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Lươn Spaghetti Đầu To",
      "distribution": "Đặc Sản Đảo Sao",
      "starPrice": "★ 185 · ★★ 204 · ★★★ 240"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Hương",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Mint Tetra",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 45 · ★★ 50 · ★★★ 58",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Burton Ấp Miệng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Killi Đuôi Lia",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Chó Vây Đỏ",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 42 · ★★ 46 · ★★★ 55",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Koi Shiro Utsuri",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Chuối Hoa",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 40 · ★★ 44 · ★★★ 52",
      "islets": "Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Hồ Nhỏ, Đảo Suối Thông, Đảo Sóng Tuyết, Đảo Trạm Tuyết"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Nóc Lùn",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Nóc Vàng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Neon",
      "distribution": "Taffeh",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Vân",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Vân Vàng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hoàng Bảo Yến",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Thác Cao, Đảo Gai Xương Rồng, Đảo Bình Gốm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Cichlid Công Xanh Neon",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 141 · ★★ 155 · ★★★ 183",
      "islets": "Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Thác Cao, Đảo Gai Xương Rồng, Đảo Bình Gốm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Chạch Kim Cương Đỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Koi Asagi Vằn Cam",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 34 · ★★ 37 · ★★★ 44"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Hỏa Tiễn Mõm Sấu",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 152 · ★★ 167 · ★★★ 198"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Nóc Vân Đậm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Bảo Liên Đăng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 40 · ★★ 44 · ★★★ 52"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Mương",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Taimen",
      "distribution": "Hexia",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Lóc Châu Phi",
      "distribution": "Taffeh",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Koi Calico",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45",
      "islets": "Đảo Đêm Rừng Tre, Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Tên Lửa",
      "distribution": "Hexia",
      "starPrice": "★ 43 · ★★ 47 · ★★★ 56"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Gạo Nhật Bản",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Đêm Rừng Tre, Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước, Đảo Dâu Tuyết, Đảo Suối Tuyết và 10 đảo khác"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Kim Tơ",
      "distribution": "Hexia",
      "starPrice": "★ 31 · ★★ 34 · ★★★ 40"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Killi Vàng",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 39 · ★★ 43 · ★★★ 51",
      "islets": "Đảo Đêm Rừng Tre, Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Lóc Bông",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 167 · ★★ 184 · ★★★ 217",
      "islets": "Đảo Đêm Rừng Tre, Đảo Vườn Tỏi, Đảo Giữa Hồ, Đảo Cối Nước"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Tai Tượng Da Beo",
      "distribution": "Taffeh",
      "starPrice": "★ 40 · ★★ 44 · ★★★ 52"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Ngọc Trai Đen",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43",
      "islets": "Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Thác Cao, Đảo Gai Xương Rồng, Đảo Bình Gốm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Rắn Cỏ",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 173 · ★★ 190 · ★★★ 225",
      "islets": "Đảo Bờ Đêm, Đảo Hũ Nhỏ"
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
      "sizeLabel": "Bóng Rất Lớn (XL)",
      "viName": "Cá Tầm Kaluga",
      "distribution": "Hexia",
      "starPrice": "★ 197 · ★★ 217 · ★★★ 256"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Chạch Lửa",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Sọc Ngựa Hồng",
      "distribution": "Hexia",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "sizeLabel": "Bóng Vừa (M)",
      "viName": "Cá Lóc Mặt Trăng Đỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234"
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
      "sizeLabel": "Bóng Nhỏ (S)",
      "viName": "Cá Chạch Rắn",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Masu Anh Đào",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "sizeLabel": "Bóng Lớn (L)",
      "viName": "Cá Hồi Nước Ngọt",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 170 · ★★ 187 · ★★★ 221"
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
      "galaxy": "Bờ biển",
      "viName": "Xương Rồng Biển",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 52 · ★★ 57 · ★★★ 68"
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
      "galaxy": "Bờ biển",
      "viName": "Tôm Càng Biển",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78"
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
      "galaxy": "Bờ biển",
      "viName": "Ghẹ Ba Chấm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78"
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
      "galaxy": "Chung",
      "viName": "Cua Pha Lê",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 68 · ★★ 75 · ★★★ 88",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Ốc Mượn Hồn Xanh Điện",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Chung",
      "viName": "Ốc Giác",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286"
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
      "galaxy": "Bờ biển",
      "viName": "Hải Quỳ Bong Bóng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32"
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
      "galaxy": "Chung",
      "viName": "Tôm Hùm Rạn San Hô Tím",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 173 · ★★ 190 · ★★★ 225"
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
      "galaxy": "Bờ biển",
      "viName": "Sò Điệp Sơn Dầu",
      "distribution": "Taffeh",
      "starPrice": "★ 65 · ★★ 72 · ★★★ 84"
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
      "galaxy": "Bờ biển",
      "viName": "Dứa Biển",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32"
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
      "galaxy": "Bờ biển",
      "viName": "Cua Dâu Tây",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 59 · ★★ 65 · ★★★ 77"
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
      "galaxy": "Bờ biển",
      "viName": "Cua Càng Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 23 · ★★ 25 · ★★★ 30"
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
      "galaxy": "Bờ biển",
      "viName": "Cua Hoàng Đạo",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78"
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
      "galaxy": "Chung",
      "viName": "Còng Trắng",
      "distribution": "Hexia",
      "starPrice": "★ 58 · ★★ 64 · ★★★ 75"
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
      "galaxy": "Chung",
      "viName": "Tôm Hùm Gai Đỏ",
      "distribution": "Hexia",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286"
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
      "galaxy": "Chung",
      "viName": "Tôm Hùm Đá",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 197 · ★★ 217 · ★★★ 256"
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
      "galaxy": "Bờ biển",
      "viName": "Tôm Hùm Kiếm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78"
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
      "galaxy": "Chung",
      "viName": "Tôm Hùm Gai",
      "distribution": "Taffeh",
      "starPrice": "★ 228 · ★★ 251 · ★★★ 296"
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
      "galaxy": "Bờ biển",
      "viName": "Tôm Tích Đuôi Sống Kiếm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 65 · ★★ 72 · ★★★ 84"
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
      "galaxy": "Bờ biển",
      "viName": "Tôm Thẻ Chân Trắng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Dã Tràng Xấu Xí",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Nhum Biển Đốm",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 21 · ★★ 23 · ★★★ 27",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Bọ Biển Khổng Lồ",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 222 · ★★ 244 · ★★★ 289",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Cua Đầu Hói Béo Ú",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 198 · ★★ 218 · ★★★ 257",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Cua Đá Sần Sùi",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32"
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
      "galaxy": "Bờ biển",
      "viName": "Ốc Móng Tay",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32"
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
      "galaxy": "Chung",
      "viName": "Bào Ngư Hoàng Kim",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 68 · ★★ 75 · ★★★ 88",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Ghẹ Nhung",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Cua Cúm Núm",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Tôm Càng Biển Giả",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 59 · ★★ 65 · ★★★ 77",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Hàu Gai",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Bãi Biển, Đảo Tôm Hùm"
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
      "galaxy": "Bờ biển",
      "viName": "Tôm Hùm Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78"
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
      "galaxy": "Chung",
      "viName": "Tôm Tít Vàng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78"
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
      "galaxy": "Chung",
      "viName": "Sâu Bobbit",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 191 · ★★ 210 · ★★★ 248"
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
      "galaxy": "Chung",
      "viName": "Hải Tiêu Gấu Trúc Xương",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286"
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
      "galaxy": "Chung",
      "viName": "Bướm Hổ Vằn",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Bướm Phượng Cánh Kiếm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43"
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
      "galaxy": "Chung",
      "viName": "Đom Đóm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Bướm Đầu Cánh Đỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Bướm Xanh Thiên Thanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ và 13 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bướm Phượng Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ và 13 đảo khác"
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
      "galaxy": "Hexia",
      "viName": "Bướm Phượng Cực Quang",
      "distribution": "Hexia",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234"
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
      "galaxy": "Chung",
      "viName": "Bướm Điện",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 122 · ★★ 134 · ★★★ 159"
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
      "galaxy": "Chung",
      "viName": "Bướm Ngọc Baron",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 133 · ★★ 146 · ★★★ 173"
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
      "galaxy": "Chung",
      "viName": "Bướm Loang Báo Hỷ",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 13 · ★★ 14 · ★★★ 17"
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
      "galaxy": "Chung",
      "viName": "Bướm Kiếm Thăng Thiên",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 18 · ★★ 20 · ★★★ 23"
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
      "galaxy": "Chung",
      "viName": "Bướm Nữ Hoàng",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ"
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
      "galaxy": "Chung",
      "viName": "Bướm Morpho Xanh",
      "distribution": "Taffeh",
      "starPrice": "★ 185 · ★★ 204 · ★★★ 240"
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
      "galaxy": "Chung",
      "viName": "Bướm Giả Ngọc Hiếm Đỏ",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 45 · ★★ 50 · ★★★ 58",
      "islets": "Đảo Khu Mỏ, Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Hàng Rào, Đảo Gai Xương Rồng, Đảo Dạ Trùng"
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
      "galaxy": "Chung",
      "viName": "Bướm Cú",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 164 · ★★ 180 · ★★★ 213",
      "islets": "Đảo Bờ Đêm, Đảo Dạ Trùng"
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
      "galaxy": "Chung",
      "viName": "Ngài Nhật Lụa",
      "distribution": "Hexia",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45"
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
      "galaxy": "Chung",
      "viName": "Bướm Chim Ruồi",
      "distribution": "Hexia",
      "starPrice": "★ 159 · ★★ 175 · ★★★ 207"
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
      "galaxy": "Chung",
      "viName": "Bọ Xén Tóc Cổ Đỏ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Kim Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Hổ Bá Vương",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 41 · ★★ 45 · ★★★ 53",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ"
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
      "galaxy": "Chung",
      "viName": "Bọ Kẹp Kìm Đỏ Hai Đốm",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ"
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
      "galaxy": "Chung",
      "viName": "Bướm Tầm Ma",
      "distribution": "Hexia",
      "starPrice": "★ 17 · ★★ 19 · ★★★ 22"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Kim Khổng Lồ",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Bọ Hung Hoa",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Khu Mỏ, Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Hàng Rào, Đảo Gai Xương Rồng, Đảo Dạ Trùng"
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
      "galaxy": "Chung",
      "viName": "Ngài Ma",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Bờ Đêm, Đảo Dạ Trùng"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Savagei",
      "distribution": "Taffeh",
      "starPrice": "★ 169 · ★★ 186 · ★★★ 220"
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
      "galaxy": "Chung",
      "viName": "Ong Nhện",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "galaxy": "Chung",
      "viName": "Ngài Diều Hâu",
      "distribution": "Taffeh",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Rệp Len Tuyết",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 12 · ★★ 13 · ★★★ 16"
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
      "galaxy": "Chung",
      "viName": "Đom Đóm Tuyết Sừng Cưa",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 42 · ★★ 46 · ★★★ 55"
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
      "galaxy": "Núi",
      "viName": "Kiến Núi Hôi",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 199 · ★★ 219 · ★★★ 259"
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
      "galaxy": "Chung",
      "viName": "Bướm Xanh Lục Bảo",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bướm Xanh Cỏ Nhạt",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 12 · ★★ 13 · ★★★ 16",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Ngài Báo Vàng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Kabuto",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ và 13 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Ngài Trúc Đào",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 34 · ★★ 37 · ★★★ 44"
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
      "galaxy": "Chung",
      "viName": "Ngài Tằm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 14 · ★★ 15 · ★★★ 18"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Hoa Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Chàm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 12 · ★★ 13 · ★★★ 16"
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
      "galaxy": "Chung",
      "viName": "Ngài Diều Hâu Voi",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Sừng Hươu",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 40 · ★★ 44 · ★★★ 52"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Ánh Kim",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45"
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
      "galaxy": "Hang động",
      "viName": "Ngài Đuôi Dài",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 153 · ★★ 168 · ★★★ 199"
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
      "galaxy": "Chung",
      "viName": "Ngài Móc Màn",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 146 · ★★ 161 · ★★★ 190"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Ăn Lá Xanh",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 42 · ★★ 46 · ★★★ 55",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Kim Loại",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Khu Mỏ, Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Hàng Rào, Đảo Gai Xương Rồng, Đảo Dạ Trùng"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Goliath",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 44 · ★★ 48 · ★★★ 57",
      "islets": "Đảo Khu Mỏ, Đảo Bờ Đêm, Đảo Vườn Trái Cây, Đảo Hàng Rào, Đảo Gai Xương Rồng, Đảo Dạ Trùng"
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
      "galaxy": "Chung",
      "viName": "Bọ Rùa Đồng Tiền Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ và 13 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Đom Đóm Cửa Sổ Viền Cam",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "galaxy": "Chung",
      "viName": "Bọ Xén Tóc Xanh",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 194 · ★★ 213 · ★★★ 252"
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
      "galaxy": "Chung",
      "viName": "Ngài Satin",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "galaxy": "Chung",
      "viName": "Ong Vò Vẽ",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 13 · ★★ 14 · ★★★ 17",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Hung Đốm Vàng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Đất",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 15 · ★★ 17 · ★★★ 19"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Săn Sâu Bướm",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 178 · ★★ 196 · ★★★ 231",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ và 13 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Đất Sáu Chấm",
      "distribution": "Taffeh",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Kiến Mật",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Kiến Thợ Gặt",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 14 · ★★ 15 · ★★★ 18"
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
      "galaxy": "Chung",
      "viName": "Ốc Sọc Vườn",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 12 · ★★ 13 · ★★★ 16"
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
      "galaxy": "Chung",
      "viName": "Thằn Lằn Da Báo",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 182 · ★★ 200 · ★★★ 237"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Thả Bom",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ và 13 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Sừng Hươu To",
      "distribution": "Hexia",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Bướm Đốm Sao",
      "distribution": "Taffeh",
      "starPrice": "★ 184 · ★★ 202 · ★★★ 239"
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
      "galaxy": "Chung",
      "viName": "Bọ Hung",
      "distribution": "Taffeh",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Kiến Hôi",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "galaxy": "Chung",
      "viName": "Bọ Ánh Kim Tím",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234"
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
      "galaxy": "Season of Snowfall",
      "viName": "Kiến Quân Đội",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 32 · ★★ 35 · ★★★ 42",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Ngựa Phong Lan",
      "distribution": "Hexia",
      "starPrice": "★ 194 · ★★ 213 · ★★★ 252"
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
      "galaxy": "Chung",
      "viName": "Ong Mật",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "galaxy": "Chung",
      "viName": "Ngài Cánh Trong Cà Phê",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 45 · ★★ 50 · ★★★ 58"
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
      "galaxy": "Chung",
      "viName": "Ngài Mặt Trăng",
      "distribution": "Taffeh",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47"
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
      "galaxy": "Chung",
      "viName": "Ngài Mặt Trời",
      "distribution": "Taffeh",
      "starPrice": "★ 32 · ★★ 35 · ★★★ 42"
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
      "galaxy": "Chung",
      "viName": "Ong Mật Cape",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 17 · ★★ 19 · ★★★ 22"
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
      "galaxy": "Chung",
      "viName": "Ong Nghệ",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "galaxy": "Chung",
      "viName": "Bướm Cánh Lưới Bản Đồ",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ"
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
      "galaxy": "Chung",
      "viName": "Bướm Phượng Cựu Thế Giới",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Ong Đen",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Ốc Núi Xanh",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Ong Bắp Cày Vàng",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Bình Minh",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43",
      "islets": "Đảo Mỏ Xám, Đảo Đêm Rừng Tre, Đảo Ven Biển, Đảo Thu Phong, Đảo Hoa Viên, Đảo Nhà Nhỏ"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Bướm",
      "distribution": "Hexia",
      "starPrice": "★ 42 · ★★ 46 · ★★★ 55"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Ngô",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Đai Ngọc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 39 · ★★ 43 · ★★★ 51"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Ớt",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 16 · ★★ 18 · ★★★ 21"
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
      "galaxy": "Chung",
      "viName": "Chuồn Chuồn Trán Xanh",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 36 · ★★ 40 · ★★★ 47",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Mộc",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 37 · ★★ 41 · ★★★ 48"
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
      "galaxy": "Chung",
      "viName": "Bọ Hề",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 33 · ★★ 36 · ★★★ 43"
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
      "galaxy": "Chung",
      "viName": "Bọ Kẹo Ngọt",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 157 · ★★ 173 · ★★★ 204"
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
      "galaxy": "Islets",
      "viName": "Bọ Chân Đều Yeti",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 41 · ★★ 45 · ★★★ 53"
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
      "galaxy": "Chung",
      "viName": "Ốc Sên Bạch Ngọc",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 13 · ★★ 14 · ★★★ 17",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Ngựa",
      "distribution": "Hexia",
      "starPrice": "★ 18 · ★★ 20 · ★★★ 23"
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
      "galaxy": "Chung",
      "viName": "Bọ Rùa Đỏ Rực",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 38 · ★★ 42 · ★★★ 49",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Hung Trắng",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 20 · ★★ 22 · ★★★ 26",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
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
      "galaxy": "Chung",
      "viName": "Bọ Cánh Cứng Lá Gân",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 35 · ★★ 39 · ★★★ 45"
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
      "galaxy": "Chung",
      "viName": "Bù Rầy Đen",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 18 · ★★ 20 · ★★★ 23"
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
      "galaxy": "Season of Snowfall",
      "viName": "Thằn Lằn Da Báo Bão Tuyết",
      "distribution": "Đặc Sản Đảo Sao Mùa Tuyết Phủ",
      "starPrice": "★ 180 · ★★ 198 · ★★★ 234",
      "islets": "Đảo Tuyết Khoáng, Đảo Dâu Tuyết, Đảo Suối Tuyết, Đảo Điền Viên, Đảo Suối Thông, Đảo Trạm Tuyết và 1 đảo khác"
    },
    {
      "name": "Pea Pebble Crab",
      "viName": "Cua Đậu",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43001_Cre_2biobeach_douxingquanxie_b.webp",
      "distribution": "Hexia",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "True Lobster",
      "viName": "Tôm Hùm Càng Rồng",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43004_Cre_2biobeach_aolongxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Hai Bãi, Đảo Đá Ngầm, Đảo Bãi Biển, Đảo Tôm Hùm, Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Ornate Rock Lobster",
      "viName": "Tôm Hùm Bông",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43005_Cre_2biobeach_jinxiulongxia_b.webp",
      "distribution": "Hexia",
      "starPrice": "★ 277 · ★★ 305 · ★★★ 360",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Hermit Crab",
      "viName": "Ốc Mượn Hồn",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43007_Cre_2biobeach_jijuxie_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Tiger Prawn",
      "viName": "Tôm Sú Vằn",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43011_Cre_2biobeach_huwenduixia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 22 · ★★ 24 · ★★★ 29",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Sea Urchin",
      "viName": "Nhum Biển",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43014_Cre_2biobeach_haidan_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 24 · ★★ 26 · ★★★ 31",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Skunk Cleaner Shrimp",
      "viName": "Tôm Bác Sĩ",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43016_Cre_2biobeach_yishengxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 59 · ★★ 65 · ★★★ 77",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Red Egg Crab",
      "viName": "Cua Trứng Đỏ",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43017_Cre_2biobeach_zhengzhiaijiexie_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 26 · ★★ 29 · ★★★ 34",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Heart Cockle",
      "viName": "Sò Trái Tim",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43018_Cre_2biobeach_xinniaoge_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 64 · ★★ 70 · ★★★ 83",
      "islets": "Đảo Hai Bãi, Đảo Đá Ngầm, Đảo Bãi Biển, Đảo Tôm Hùm, Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Flat Rock Crab",
      "viName": "Cua Đá Dẹt",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43020_Cre_2biobeach_luozhangdunpaixie_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Đá Ngầm, Đảo Bãi Biển, Đảo Hang Xanh",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Tuxedo Sea Urchin",
      "viName": "Nhum Biển Tuxedo",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43023_Cre_2biobeach_lanlifuhaidan_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 58 · ★★ 64 · ★★★ 75",
      "islets": "Đảo Hai Bãi, Đảo Tôm Hùm, Đảo Chợ Đêm",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Mantis Shrimp",
      "viName": "Tôm Tít",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43024_Cre_2biobeach_pipixia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Green Sea Urchin",
      "viName": "Nhum Biển Xanh",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43025_Cre_2biobeach_lvhaidan_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Red Spotted Porcelain Crab",
      "viName": "Cua Sứ Hải Quỳ",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43026_Cre_2biobeach_hongbanxinyancixie_b.webp",
      "distribution": "Hexia",
      "starPrice": "★ 203 · ★★ 223 · ★★★ 264",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Painted Lobster",
      "viName": "Tôm Hùm Sen",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43027_Cre_2biobeach_zaselongxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Pearl Oyster",
      "viName": "Trai Ngọc",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43029_Cre_2biobeach_zhubei_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 25 · ★★ 28 · ★★★ 32",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Neptune Lobster",
      "viName": "Tôm Hùm Neptune",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43030_Cre_2biobeach_haishenhouhaiaoxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 263 · ★★ 289 · ★★★ 342",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Striped Bumblebee Shrimp",
      "viName": "Tôm Sọc Bumblebee",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43031_Cre_2biobeach_mifengxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 51 · ★★ 56 · ★★★ 66",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Fire Urchin",
      "viName": "Nhum Biển Lửa",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43032_Cre_2biobeach_huoyanhaidan_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 214 · ★★ 235 · ★★★ 278",
      "islets": "Đảo Đá Ngầm, Đảo Bãi Biển, Đảo Hang Xanh",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Multicolored Spiny Oyster",
      "viName": "Sò Gai Khổng Lồ",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43033_Cre_2biobeach_lanjuhaijuge_b.webp",
      "distribution": "Hexia",
      "starPrice": "★ 225 · ★★ 248 · ★★★ 292",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Spiny Blind Lobster",
      "viName": "Tôm Mù Gai Biển",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43034_Cre_2biobeach_micimanglongxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Deep-Sea Coral Crab",
      "viName": "Cua San Hô Biển Sâu",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43035_Cre_2biobeach_shenhaishanhuxie_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 250 · ★★ 275 · ★★★ 325",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Moon Crab",
      "viName": "Cua Mặt Trăng",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43036_Cre_2biobeach_shenglilimingxie_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 22 · ★★ 24 · ★★★ 29",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Striped Hermit Crab",
      "viName": "Ốc Mượn Hồn Sọc",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43037_Cre_2biobeach_hongwenjijuxie_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 61 · ★★ 67 · ★★★ 79",
      "islets": "Đảo Hai Bãi, Đảo Đá Ngầm",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Six-Rayed Star",
      "viName": "Sao Biển Sáu Cánh",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43038_Cre_2biobeach_liuwanfushehaixing_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 56 · ★★ 62 · ★★★ 73",
      "islets": "Đảo Hai Bãi, Đảo Đá Ngầm",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Candy-Striped Shrimp",
      "viName": "Tôm Sọc Kẹo",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43039_Cre_2biobeach_tangguotiaowenxia_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 57 · ★★ 63 · ★★★ 74",
      "islets": "Đảo Hai Bãi, Đảo Đá Ngầm",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Rainbow Mantis Shrimp",
      "viName": "Tôm Bọ Ngựa Cầu Vồng",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43040_Cre_2biobeach_caihongtanglangxia_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 217 · ★★ 239 · ★★★ 282",
      "islets": "Đảo Hai Bãi, Đảo Đá Ngầm",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Black Crab",
      "viName": "Cua Bùn",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43041_Cre_2biobeach_qingxie_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 20 · ★★ 22 · ★★★ 26",
      "islets": "",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Cushion Star",
      "viName": "Sao Biển Gối",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43042_Cre_2biobeach_haiyanhaixing_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 23 · ★★ 25 · ★★★ 30",
      "islets": "",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Banded Coral Shrimp",
      "viName": "Tôm San Hô Sọc",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43043_Cre_2biobeach_meirenxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Hai Bãi, Đảo Đá Ngầm, Đảo Bãi Biển, Đảo Tôm Hùm, Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Thorny Oyster",
      "viName": "Sò Hamburger",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43044_Cre_2biobeach_hanbaobei_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 220 · ★★ 242 · ★★★ 286",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Sally Lightfoot Crab",
      "viName": "Cua Đá Đỏ",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43052_Cre_2biobeach_hongshixie_b.webp",
      "distribution": "Taffeh",
      "starPrice": "★ 69 · ★★ 76 · ★★★ 90",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Pink Spiny Lobster",
      "viName": "Tôm Hùm Gai Hồng",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43053_Cre_2biobeach_meiguilongxia_b.webp",
      "distribution": "Taffeh",
      "starPrice": "★ 51 · ★★ 56 · ★★★ 66",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Purple Scallop",
      "viName": "Sò Điệp Tím",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43054_Cre_2biobeach_zihaishange_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Angel Red Shrimp",
      "viName": "Tôm Đỏ Argentina",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43055_Cre_2biobeach_tianshihongxia_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 68 · ★★ 75 · ★★★ 88",
      "islets": "Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Magnificent Anemone Shrimp",
      "viName": "Tôm Cộng Sinh Hải Quỳ",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43056_Cre_2biobeach_haikuiyanxia_b.webp",
      "distribution": "Taffeh",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Hingebeak Shrimp",
      "viName": "Tôm Lạc Đà",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43057_Cre_2biobeach_jixiexia_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 70 · ★★ 77 · ★★★ 91",
      "islets": "Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Ribbed Cockle",
      "viName": "Sò Sọc Nữ Thần",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43058_Cre_2biobeach_nvshenniaoweige_b.webp",
      "distribution": "Taffeh",
      "starPrice": "★ 194 · ★★ 213 · ★★★ 252",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Zebra Mantis Shrimp",
      "viName": "Tôm Tít Vằn",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43059_Cre_2biobeach_banmatanglangxia_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 203 · ★★ 223 · ★★★ 264",
      "islets": "Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Flat‑Clawed Hermit Crab",
      "viName": "Ốc Mượn Hồn Chân Dẹt",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43060_Cre_2biobeach_bianzhijijuxie_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "Đảo Chợ Đêm, Đảo Hang Xanh",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Morning Sun Star",
      "viName": "Sao Biển Mặt Trời",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43061_Cre_2biobeach_taiyanghaixing_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 60 · ★★ 66 · ★★★ 78",
      "islets": "",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Scalloped Spiny Lobster",
      "viName": "Tôm Hùm Vân Sóng",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43062_Cre_2biobeach_bowenlongxia_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 29 · ★★ 32 · ★★★ 38",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Pronghorn Spiny Lobster",
      "viName": "Tôm Hùm Ghì",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43063_Cre_2biobeach_mimaolongxia_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu H83 Hexia",
      "starPrice": "★ 213 · ★★ 234 · ★★★ 277",
      "islets": "",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Fiddler Crab",
      "viName": "Còng",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43064_Cre_2biobeach_zhaochaoxie_b.webp",
      "distribution": "Toàn Khu Vực",
      "starPrice": "★ 224 · ★★ 246 · ★★★ 291",
      "islets": "",
      "galaxy": "Chung",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Flower Crab",
      "viName": "Ghẹ Xanh",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43065_Cre_2biobeach_suozixie_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 28 · ★★ 31 · ★★★ 36",
      "islets": "",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Peacock Mantis Shrimp",
      "viName": "Tôm Bọ Ngựa Công",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43066_Cre_2biobeach_queweitanglangxia_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 171 · ★★ 188 · ★★★ 222",
      "islets": "",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
    },
    {
      "name": "Disk Abalone",
      "viName": "Bào Ngư",
      "type": "critter",
      "time": "Any time",
      "weather": "Any Weather",
      "season": "Year-Round",
      "size": "Chưa rõ",
      "price": 0,
      "img": "https://cdn.miracleparade.com/icons/43067_Cre_2biobeach_panbao_b.webp",
      "distribution": "Đặc Sản Đảo Sao Khu T31 Taffeh",
      "starPrice": "★ 24 · ★★ 26 · ★★★ 31",
      "islets": "",
      "galaxy": "Tiểu đảo Starsea",
      "group": "bug",
      "location": "Thân cây / Bụi cỏ / Mặt đất",
      "locCat": "tree_ground"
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
  ],
  "neighbors": [
    {
      "id": "glenn",
      "name": "Glenn",
      "viName": "Glenn",
      "galaxy": "Chung",
      "birthday": "1/5",
      "desc": "Glenn là chủ tiệm của Loomix Co., người đứng sau Tiệm Của Glenn, nơi khởi đầu là một sạp hàng nhỏ rồi lớn dần thành cửa hàng tạp hóa của hành tinh. Anh nhập hàng mỗi ngày, mua gần như mọi thứ bạn muốn bán và thu mua nông sản theo giá Chợ Xanh hiện tại, nên anh là hàng xóm bạn sẽ ghé nhiều nhất. Anh nhỏ con đến mức với tới quầy của chính mình cũng phải tốn chút công sức.",
      "lovedGifts": [],
      "img": "assets/neighbors/0003Npc_Gelian_s.webp"
    },
    {
      "id": "elsasani",
      "name": "Elsasani",
      "viName": "Elsasani",
      "galaxy": "Chung",
      "birthday": "14/2",
      "desc": "Elsasani trông coi Trạm Hành Tinh và cầm lái mỗi khi bạn ra Biển Sao, thường nhanh hơn mức hành khách mong muốn. Cô tinh nghịch và thích chơi khăm, và những hàng xóm khác thường nhắc đến cô với vẻ vừa nể vừa dè chừng.",
      "lovedGifts": [],
      "img": "assets/neighbors/0005Npc_Shasha_mini.webp"
    },
    {
      "id": "mors",
      "name": "Mors",
      "viName": "Mors",
      "galaxy": "Chung",
      "birthday": "8/12",
      "desc": "Mors, được mọi người gọi là Dr. Mors, là nhà nghiên cứu điều hành Vạn Tượng Hội Quán. Hãy mang đến cho anh những sinh vật, nông sản và các món khác bạn thu thập được, anh sẽ giám định và thêm phần quyên tặng của bạn vào hội quán. Anh biết đôi chút về gần như mọi thứ và giải thích với tốc độ mà ít hàng xóm nào theo kịp.",
      "lovedGifts": [],
      "img": "assets/neighbors/0007Npc_Mors_s.webp"
    },
    {
      "id": "manna",
      "name": "Manna",
      "viName": "Manna",
      "galaxy": "Hexia",
      "birthday": "22/2",
      "desc": "Manna là một diễn viên hành động tập Vịnh Xuân, lớn lên cùng những bộ phim võ thuật cũ xem ở quán trà nơi cô làm việc. Cô luyện tập chăm chỉ, nghiêm túc với nghề và vẫn đang theo đuổi cơ hội lớn trên màn ảnh. Bạn có thể gặp cô trên bản đồ sao Hexia.",
      "lovedGifts": [
        {
          "eng": "Peach Grove Master Wooden Dummy",
          "vie": "Cọc Người Gỗ Rừng Đào Kiếm Hiệp"
        },
        {
          "eng": "Peach Grove Master Plum Blossom Poles",
          "vie": "Cọc Hoa Mai Rừng Đào Kiếm Hiệp"
        },
        {
          "eng": "Professional Projector",
          "vie": "Máy Chiếu Chuyên Nghiệp"
        }
      ],
      "img": "assets/neighbors/0011Npc_Manna_s.webp"
    },
    {
      "id": "medowlyn",
      "name": "Medowlyn",
      "viName": "Medowlyn",
      "galaxy": "Chung",
      "birthday": "5/7",
      "desc": "Medowlyn là một nhà thiết kế gấu bông, mềm lòng trước mọi thứ bông xù. Cô tự tay may gấu bông và gửi chúng đi khắp Biển Sao để chúng tạo nên kỷ niệm mới với người nhận, và cô thường xin ảnh cùng những món nho nhỏ để khơi gợi thiết kế tiếp theo.",
      "lovedGifts": [
        {
          "eng": "Wildgrass",
          "vie": "Cỏ Dại"
        },
        {
          "eng": "Sleepymoon Nightgown",
          "vie": "Áo Choàng Ngủ Trăng Thơ"
        },
        {
          "eng": "Cloudlet Cookies",
          "vie": "Bánh Quy Đám Mây"
        },
        {
          "eng": "Fluffy Clouds Plushie",
          "vie": "Gấu Bông Mây Bồng"
        }
      ],
      "img": "assets/neighbors/npc_12_s.webp"
    },
    {
      "id": "trixie",
      "name": "Trixie",
      "viName": "Trixie",
      "galaxy": "Chung",
      "birthday": "1/4",
      "desc": "Trixie là phát thanh viên thực tập của hành tinh. Cô dẫn Bản Tin Sóng Siêu Ngắn cùng trợ lý, đưa tin về thời tiết và chuyện trong ngày, và phỏng vấn hàng xóm cho các bản tin trong lúc nỗ lực vượt qua kỳ sát hạch phát thanh viên.",
      "lovedGifts": [],
      "img": "assets/neighbors/0016Npc_Queke_s.webp"
    },
    {
      "id": "frostia",
      "name": "Frostia",
      "viName": "Frostia",
      "galaxy": "Chung",
      "birthday": "9/9",
      "desc": "Frostia là một người ngắm sao trầm lặng đến từ Học Viện Khám Phá, dễ nhận ra nhờ ba chiếc đuôi tỏa sáng dịu nhẹ. Cô dành các buổi đêm bên kính viễn vọng để lần theo đường đi của các vì sao và đến hành tinh sau một thời gian dài du hành, tìm một nơi để nghỉ ngơi.",
      "lovedGifts": [],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1005.webp"
    },
    {
      "id": "mobai",
      "name": "Mobai",
      "viName": "Mobai",
      "galaxy": "Chung",
      "birthday": "19/2",
      "desc": "Mobai làm việc cho Loomix Co. và là hàng xóm đầu tiên chào đón bạn, xuất hiện cùng một ấm trà nổi tiếng kỳ lạ của anh. Anh lo chỗ ở cho người mới đến, giúp hành tinh phát triển từ một khu trại thành thị trấn đàng hoàng, và tổ chức các sự kiện theo mùa như Lễ Hội Quà Tinh Tú và buổi bắn pháo hoa của khu phố.",
      "lovedGifts": [],
      "img": "assets/neighbors/1007Npc_Mobai_s.webp"
    },
    {
      "id": "rebella",
      "name": "Rebella",
      "viName": "Rebella",
      "galaxy": "Chung",
      "birthday": "9/2",
      "desc": "Rebella là một thợ đá quý đến từ Phố Đá Quý, chưa từng gặp quy tắc nào mà cô muốn tuân theo. Đưa cho cô một Khối Đá Chưa Biết, cô sẽ đoán chất lượng của nó rồi bổ ra lấy khoáng vật bên trong. Cô sưu tầm đủ loại đá cuội và luôn tìm kiếm viên lấp lánh tiếp theo.",
      "lovedGifts": [
        {
          "eng": "Goldflux Ore",
          "vie": "Quặng Goldflux"
        },
        {
          "eng": "BBQ Meatshrooms",
          "vie": "Nấm Thịt Nướng BBQ"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1008.webp"
    },
    {
      "id": "isaki",
      "name": "Isaki",
      "viName": "Isaki",
      "galaxy": "Hexia",
      "birthday": "22/7",
      "desc": "Isaki là một Nhà Huấn Luyện Đấu Bọ, đi đâu cũng có bạn đồng hành Bọ Kabuto của mình, Daikabutomaru. Cậu từng là một đứa trẻ nhút nhát, và việc luyện tập cùng chú bọ là cách cậu tìm thấy lòng can đảm. Cậu lễ phép hết mực và hiếm khi cưỡng lại được một khu trưng bày côn trùng hay. Bạn có thể gặp cậu trên bản đồ sao Hexia.",
      "lovedGifts": [
        {
          "eng": "Kabuto Beetle",
          "vie": "Bọ Kabuto"
        },
        {
          "eng": "Rustic Dog House",
          "vie": "Ổ Chó Mộc Mạc"
        },
        {
          "eng": "Golden Daikabutomaru Statue",
          "vie": "Tượng Daikabutomaru Vàng"
        },
        {
          "eng": "Kabuto Rice Bun",
          "vie": "Bánh Gạo Kabuto"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1009.webp"
    },
    {
      "id": "yunguo",
      "name": "Yunguo",
      "viName": "Yunguo",
      "galaxy": "Hexia",
      "birthday": "19/9",
      "desc": "Yunguo là một nhà trồng trọt, học cách trồng cây trong vườn rau của bà và từ đó chưa bao giờ ngừng gieo trồng. Cô nhút nhát và dễ đỏ mặt, nhưng kiên nhẫn với hạt giống và đất đai, và rất vui khi được nói chuyện về cây trồng. Bạn có thể gặp cô trên bản đồ sao Hexia.",
      "lovedGifts": [
        {
          "eng": "Granny's Veggie Fried Rice",
          "vie": "Cơm Chiên Rau Củ Bà Nấu"
        },
        {
          "eng": "Bamboo Apple Slushie",
          "vie": "Đá Xay Táo Tre"
        },
        {
          "eng": "Apple",
          "vie": "Táo"
        },
        {
          "eng": "Bamboo Log",
          "vie": "Tre"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1010.webp"
    },
    {
      "id": "dorjelang",
      "name": "Dorjelang",
      "viName": "Dorjelang",
      "galaxy": "Hexia",
      "birthday": "2/5",
      "desc": "Dorjelang là một thợ làm mũ và là chàng khổng lồ hiền lành đến từ vùng núi, khỏe hơn nhiều so với anh tự biết. Anh rời quê theo một người bạn, tìm được việc ở Chợ Phiên Ngân Hà, và giờ làm mũ cho khách, mỗi chiếc đều mong mang lại chút may mắn. Bạn có thể gặp anh trên bản đồ sao Hexia.",
      "lovedGifts": [
        {
          "eng": "Caterpillar Fungus Herbal Remedy",
          "vie": "Thang Dược Đông Trùng Hạ Thảo"
        },
        {
          "eng": "Cloudherder's Hatmaking Chest",
          "vie": "Rương Làm Mũ Mây Lững Lờ"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1011.webp"
    },
    {
      "id": "msafiri",
      "name": "Msafiri",
      "viName": "Msafiri",
      "galaxy": "Taffeh",
      "birthday": "8/8",
      "desc": "Msafiri là một hướng dẫn viên thám hiểm, rời quê ngay trước ngưỡng cửa trưởng thành với ước mơ đo đạc mọi hành tinh và Đảo Sao trên Biển Sao. Anh lớn lên cùng việc săn bắn và chăm sóc em trai, nên có đôi mắt tinh tường và phản xạ nhanh nhạy. Bạn có thể gặp anh trên bản đồ sao Taffeh.",
      "lovedGifts": [
        {
          "eng": "Grainharvester's Haystacks",
          "vie": "Đống Rơm Gặt Lúa Mạch"
        },
        {
          "eng": "Yellowbloom Potted Cactus",
          "vie": "Chậu Xương Rồng Hoa Vàng"
        },
        {
          "eng": "Handmade Tabby Cat Plushie",
          "vie": "Mèo Vằn Bông Handmade"
        },
        {
          "eng": "Sunny Orange Sneakers",
          "vie": "Giày Thể Thao Cam Mặt Trời Chói Chang"
        },
        {
          "eng": "Golden Savanna Tumbleweed",
          "vie": "Cỏ Lăn Xavan Hoàng Hôn"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1013.webp"
    },
    {
      "id": "nerina",
      "name": "Nerina",
      "viName": "Nerina",
      "galaxy": "Chung",
      "birthday": "8/6",
      "desc": "Nerina là một nhạc sĩ ăn nói nhỏ nhẹ, chơi đàn Lyre và hát bên bờ biển, nơi các sinh vật biển tụ lại lắng nghe. Cô nói chậm rãi và sống khép kín, nhưng sẵn lòng chơi đàn cho bất kỳ ai yêu âm nhạc.",
      "lovedGifts": [],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1015.webp"
    },
    {
      "id": "harpeno",
      "name": "Harpeno",
      "viName": "Harpeno",
      "galaxy": "Taffeh",
      "birthday": "7/12",
      "desc": "Harpeno là một tuần tra viên Biển Sao, giữ cho giao thông thông suốt và các tuyến đường an toàn. Mắt cô tinh đến mức phát hiện được rắc rối từ rất xa, dù khả năng định hướng của chính cô lại nổi tiếng là kém. Cô nghiêm khắc khi làm nhiệm vụ và mềm mỏng hơn vẻ bề ngoài. Bạn có thể gặp cô trên bản đồ sao Taffeh.",
      "lovedGifts": [
        {
          "eng": "Harborlight Signal Mood Light",
          "vie": "Đèn Tạo Không Gian Ánh Bạc"
        },
        {
          "eng": "Carapulcra Stew",
          "vie": "Carapulcra Hầm"
        },
        {
          "eng": "Harborlight Charging Bookcase",
          "vie": "Tủ Sách Nạp Năng Lượng Ánh Bạc"
        },
        {
          "eng": "EV Charging Station",
          "vie": "Trạm Sạc Xe Điện"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1017.webp"
    },
    {
      "id": "tika",
      "name": "Tika",
      "viName": "Tika",
      "galaxy": "Taffeh",
      "birthday": "16/8",
      "desc": "Tika là một sinh viên nông nghiệp và là đứa trẻ sáng dạ nhất của vườn cây quê nhà, quyết tâm trở thành người trồng cây ăn quả. Cô mang theo xẻng và cào nhỏ của riêng mình và muốn trồng một cái cây chưa ai từng thấy. Bạn có thể gặp cô trên bản đồ sao Taffeh.",
      "lovedGifts": [
        {
          "eng": "Avocado",
          "vie": "Bơ"
        },
        {
          "eng": "Chic Black Cat-Eye Sunglasses",
          "vie": "Kính Râm Mắt Mèo Đen Thời Trang"
        },
        {
          "eng": "Fruit Fiesta Donut",
          "vie": "Donut Bạch Quả"
        },
        {
          "eng": "Avocuddle Experimental Planter Box",
          "vie": "Hộp Thí Nghiệm Trái Cây Vui Nhộn"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1018.webp"
    },
    {
      "id": "heyu",
      "name": "Heyu",
      "viName": "Heyu",
      "galaxy": "Hexia",
      "birthday": "15/2",
      "desc": "Heyu là chủ Khu Suối Nước Nóng của hành tinh. Anh đến từ một gia tộc hằng năm dong thuyền về phương nam tránh rét, và đã dừng chân để mở một nơi cho khách ngâm mình nghỉ ngơi. Anh lịch thiệp, thong thả và vui nhất khi có người khác làm việc nặng thay mình. Bạn có thể gặp anh trên bản đồ sao Hexia.",
      "lovedGifts": [
        {
          "eng": "Crane of Longevity Calligraphy Set",
          "vie": "Bộ Thư Pháp Hạc Trường Sinh"
        },
        {
          "eng": "Di San Xian",
          "vie": "Địa Tam Tiên"
        },
        {
          "eng": "Leisurely Pause Tea Stove",
          "vie": "Bếp Đun Trà Nhàn Nhã"
        },
        {
          "eng": "Welcoming Pine Seed",
          "vie": "Hạt Giống Thông Đón Khách"
        }
      ],
      "img": "assets/neighbors/Img_Common_Npc_Avatar1019.webp"
    }
  ],
  "islets": [
    {
      "id": "ashen-ore-islet",
      "name": "Ashen Ore Islet",
      "viName": "Đảo Mỏ Xám",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "Đảo Quặng",
      "creatures": [
        "Bọ Kabuto",
        "Chuồn Chuồn Bình Minh",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Ăn Lá Xanh",
        "Bướm Nữ Hoàng",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Chuồn Chuồn Hổ Bá Vương",
        "Bọ Kẹp Kìm Đỏ Hai Đốm",
        "Bướm Cánh Lưới Bản Đồ"
      ],
      "specialties": [
        "Đá Vụn",
        "Thạch Anh",
        "Quặng Sắt",
        "Quặng Goldflux",
        "Hoa Chuông Trắng",
        "Hoa Chuông Vàng",
        "Hoa Chuông Xanh"
      ],
      "desc": ""
    },
    {
      "id": "night-bamboo-islet",
      "name": "Night Bamboo Islet",
      "viName": "Đảo Đêm Rừng Tre",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "specialty",
      "creatures": [
        "Cá Koi Calico",
        "Cá Gạo Nhật Bản",
        "Cá Vược Bóng Tối",
        "Cá Killi Vàng",
        "Cá Bỗng",
        "Cá Lóc Bông",
        "Cá Bơn Nước Ngọt",
        "Cá Lóc Suối",
        "Cá Quế Đốm Đỏ",
        "Cá Chạch Hoa",
        "Bọ Kabuto",
        "Chuồn Chuồn Bình Minh",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Ăn Lá Xanh",
        "Bướm Nữ Hoàng",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Chuồn Chuồn Hổ Bá Vương",
        "Bọ Kẹp Kìm Đỏ Hai Đốm",
        "Bướm Cánh Lưới Bản Đồ"
      ],
      "specialties": [
        "Tre",
        "Bụi Đỗ Quyên"
      ],
      "desc": ""
    },
    {
      "id": "garlic-garden-islet",
      "name": "Garlic Garden Islet",
      "viName": "Đảo Vườn Tỏi",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "Đảo Nông Sản",
      "creatures": [
        "Cá Koi Calico",
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Killi Vàng",
        "Cá Bỗng",
        "Cá Lóc Bông",
        "Cá Lóc Suối",
        "Cá Quế Đốm Đỏ"
      ],
      "specialties": [
        "Hoa Chuông Trắng",
        "Hoa Chuông Vàng",
        "Hoa Chuông Xanh"
      ],
      "desc": ""
    },
    {
      "id": "nightcamp-islet",
      "name": "Nightcamp Islet",
      "viName": "Đảo Lửa Đêm",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "saltwater-fish",
      "creatures": [
        "Cá Đuối Bướm Đuôi Hoa",
        "Cá Nẻ Xanh",
        "Cá Blanquillo Sọc",
        "Cá Đù Vàng",
        "Cá Vẹt Chấm Xanh",
        "Cá Bàng Chài Ngực Đỏ",
        "Cá Thiên Thần Hoàng Gia",
        "Cá Đuối Da Báo",
        "Cá Hề",
        "Cá Dìa Hai Sọc",
        "Cá Ngừ Vây Xanh",
        "Cá Thia Hoàng Gia"
      ],
      "specialties": [
        "Violet",
        "Violet Hồng"
      ],
      "desc": ""
    },
    {
      "id": "lakeheart-islet",
      "name": "Lakeheart Islet",
      "viName": "Đảo Giữa Hồ",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "freshwater-fish",
      "creatures": [
        "Cá Koi Calico",
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Killi Vàng",
        "Cá Bỗng",
        "Cá Lóc Bông",
        "Cá Lóc Suối",
        "Cá Quế Đốm Đỏ"
      ],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "seaside-islet",
      "name": "Seaside Islet",
      "viName": "Đảo Ven Biển",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "insect",
      "creatures": [
        "Bọ Kabuto",
        "Chuồn Chuồn Bình Minh",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Ăn Lá Xanh",
        "Bướm Nữ Hoàng",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Chuồn Chuồn Hổ Bá Vương",
        "Bọ Kẹp Kìm Đỏ Hai Đốm",
        "Bướm Cánh Lưới Bản Đồ"
      ],
      "specialties": [
        "Thược Dược Nhỏ Vàng"
      ],
      "desc": ""
    },
    {
      "id": "autumnbreeze-islet",
      "name": "Autumnbreeze Islet",
      "viName": "Đảo Thu Phong",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "specialty",
      "creatures": [
        "Bọ Kabuto",
        "Chuồn Chuồn Bình Minh",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Ăn Lá Xanh",
        "Bướm Nữ Hoàng",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Chuồn Chuồn Hổ Bá Vương",
        "Bọ Kẹp Kìm Đỏ Hai Đốm",
        "Bướm Cánh Lưới Bản Đồ"
      ],
      "specialties": [
        "Cây Ngân Hạnh",
        "Bụi Dành Dành"
      ],
      "desc": ""
    },
    {
      "id": "twin-beach-islet",
      "name": "Twin Beach Islet",
      "viName": "Đảo Hai Bãi",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "shore",
      "creatures": [
        "Tôm Hùm Càng Rồng",
        "Sò Trái Tim",
        "Nhum Biển Tuxedo",
        "Ốc Mượn Hồn Sọc",
        "Sao Biển Sáu Cánh",
        "Tôm Sọc Kẹo",
        "Tôm Bọ Ngựa Cầu Vồng",
        "Tôm San Hô Sọc",
        "Tôm Hùm Ghì"
      ],
      "specialties": [
        "Thược Dược Nhỏ Vàng"
      ],
      "desc": ""
    },
    {
      "id": "garden-islet",
      "name": "Garden Islet",
      "viName": "Đảo Hoa Viên",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "gameplay",
      "creatures": [
        "Bọ Kabuto",
        "Chuồn Chuồn Bình Minh",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Ăn Lá Xanh",
        "Bướm Nữ Hoàng",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Chuồn Chuồn Hổ Bá Vương",
        "Bọ Kẹp Kìm Đỏ Hai Đốm",
        "Bướm Cánh Lưới Bản Đồ"
      ],
      "specialties": [
        "Bụi Dành Dành",
        "Bụi Đỗ Quyên"
      ],
      "desc": ""
    },
    {
      "id": "waterwheel-islet",
      "name": "Waterwheel Islet",
      "viName": "Đảo Cối Nước",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "mixed-fish",
      "creatures": [
        "Cá Koi Calico",
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Killi Vàng",
        "Cá Bỗng",
        "Cá Lóc Bông",
        "Cá Lóc Suối",
        "Cá Quế Đốm Đỏ",
        "Cá Đuối Bướm Đuôi Hoa",
        "Cá Nẻ Xanh",
        "Cá Đù Vàng",
        "Cá Vẹt Chấm Xanh",
        "Cá Bàng Chài Ngực Đỏ",
        "Cá Thiên Thần Hoàng Gia",
        "Cá Đuối Da Báo",
        "Cá Hề",
        "Cá Dìa Hai Sọc",
        "Cá Thia Hoàng Gia"
      ],
      "specialties": [
        "Hoa Chuông Trắng",
        "Hoa Chuông Vàng",
        "Hoa Chuông Xanh"
      ],
      "desc": ""
    },
    {
      "id": "cabin-islet",
      "name": "Cabin Islet",
      "viName": "Đảo Nhà Nhỏ",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "insect",
      "creatures": [
        "Bọ Kabuto",
        "Chuồn Chuồn Bình Minh",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Ăn Lá Xanh",
        "Bướm Nữ Hoàng",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Chuồn Chuồn Hổ Bá Vương",
        "Bọ Kẹp Kìm Đỏ Hai Đốm",
        "Bướm Cánh Lưới Bản Đồ"
      ],
      "specialties": [
        "Violet",
        "Violet Hồng"
      ],
      "desc": ""
    },
    {
      "id": "reef-islet",
      "name": "Reef Islet",
      "viName": "Đảo Đá Ngầm",
      "galaxy": "Hexia",
      "zone": "HEXIA-H83",
      "type": "shore",
      "creatures": [
        "Tôm Hùm Càng Rồng",
        "Sò Trái Tim",
        "Cua Đá Dẹt",
        "Nhum Biển Lửa",
        "Ốc Mượn Hồn Sọc",
        "Sao Biển Sáu Cánh",
        "Tôm Sọc Kẹo",
        "Tôm Bọ Ngựa Cầu Vồng",
        "Tôm San Hô Sọc",
        "Sao Biển Mặt Trời"
      ],
      "specialties": [
        "Violet",
        "Violet Hồng"
      ],
      "desc": ""
    },
    {
      "id": "snowmine-islet",
      "name": "Snowmine Islet",
      "viName": "Đảo Tuyết Khoáng",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "Đảo Quặng",
      "creatures": [
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Rùa Đỏ Rực",
        "Ốc Núi Xanh",
        "Chuồn Chuồn Trán Xanh",
        "Bọ Hung Đốm Vàng",
        "Kiến Quân Đội",
        "Ngài Báo Vàng",
        "Bướm Xanh Lục Bảo",
        "Thằn Lằn Da Báo Bão Tuyết",
        "Bọ Hung Trắng",
        "Ong Vò Vẽ",
        "Bướm Xanh Cỏ Nhạt",
        "Ốc Sên Bạch Ngọc"
      ],
      "specialties": [
        "Thạch Anh",
        "Quặng Sắt",
        "Quặng Goldflux",
        "Bụi Nam Thiên Trúc",
        "Violet",
        "Violet Hồng"
      ],
      "desc": ""
    },
    {
      "id": "snowberry-islet",
      "name": "Snowberry Islet",
      "viName": "Đảo Dâu Tuyết",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "Đảo Nông Sản",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Quế Đốm Đỏ",
        "Cá Mint Tetra",
        "Cá Burton Ấp Miệng",
        "Cá Killi Đuôi Lia",
        "Cá Chó Vây Đỏ",
        "Cá Koi Shiro Utsuri",
        "Cá Chuối Hoa",
        "Cá Ngân Long",
        "Cá Đuối Nước Ngọt Khổng Lồ",
        "Cá Pike Đốm Trắng",
        "Cá Pike Đốm Đen",
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Rùa Đỏ Rực",
        "Ốc Núi Xanh",
        "Chuồn Chuồn Trán Xanh",
        "Bọ Hung Đốm Vàng",
        "Kiến Quân Đội",
        "Ngài Báo Vàng",
        "Bướm Xanh Lục Bảo",
        "Thằn Lằn Da Báo Bão Tuyết",
        "Cá Ngần",
        "Cá Garra",
        "Bọ Hung Trắng",
        "Ong Vò Vẽ",
        "Bướm Xanh Cỏ Nhạt",
        "Ốc Sên Bạch Ngọc"
      ],
      "specialties": [
        "Việt Quất",
        "Việt Quất Kỳ Dị",
        "Việt Quất Tươi Tốt",
        "Adonis Băng Trắng",
        "Bụi Nam Thiên Trúc"
      ],
      "desc": ""
    },
    {
      "id": "snowspring-islet",
      "name": "Snowspring Islet",
      "viName": "Đảo Suối Tuyết",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "specialty",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Quế Đốm Đỏ",
        "Cá Mint Tetra",
        "Cá Burton Ấp Miệng",
        "Cá Killi Đuôi Lia",
        "Cá Chó Vây Đỏ",
        "Cá Koi Shiro Utsuri",
        "Cá Chuối Hoa",
        "Cá Ngân Long",
        "Cá Đuối Nước Ngọt Khổng Lồ",
        "Cá Pike Đốm Trắng",
        "Cá Pike Đốm Đen",
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Rùa Đỏ Rực",
        "Ốc Núi Xanh",
        "Chuồn Chuồn Trán Xanh",
        "Bọ Hung Đốm Vàng",
        "Kiến Quân Đội",
        "Ngài Báo Vàng",
        "Bướm Xanh Lục Bảo",
        "Thằn Lằn Da Báo Bão Tuyết",
        "Cá Ngần",
        "Cá Garra",
        "Bọ Hung Trắng",
        "Ong Vò Vẽ",
        "Bướm Xanh Cỏ Nhạt",
        "Ốc Sên Bạch Ngọc"
      ],
      "specialties": [
        "Thông Đón Khách",
        "Hoa Chuông Trắng",
        "Hoa Chuông Xanh",
        "Hoa Chuông Vàng"
      ],
      "desc": ""
    },
    {
      "id": "islet-of-paths",
      "name": "Islet of Paths",
      "viName": "Đảo Đường Đi",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "saltwater-fish",
      "creatures": [
        "Cá Đuối Bướm Đuôi Hoa",
        "Cá Nẻ Xanh",
        "Cá Đù Vàng",
        "Cá Hề",
        "Cá Dìa Hai Sọc",
        "Cá Hồi Vua",
        "Cá Bò Sườn Vàng",
        "Cá Thia Hai Màu",
        "Cá Bơn Báo",
        "Cá Lưỡi Trâu Hoa Báo",
        "Cá Đuối Đốm Xanh",
        "Cá Đuối Đốm Đen",
        "Cá Bơn Công",
        "Cá Ngừ Lưng Sẫm",
        "Cá Bàng Chài Đầu Cừu Vàng",
        "Cá Bò Đuôi Hồng",
        "Cá Mú Cọp"
      ],
      "specialties": [
        "Adonis Băng Trắng"
      ],
      "desc": ""
    },
    {
      "id": "countryside-islet",
      "name": "Countryside Islet",
      "viName": "Đảo Điền Viên",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "insect",
      "creatures": [
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Rùa Đỏ Rực",
        "Ốc Núi Xanh",
        "Chuồn Chuồn Trán Xanh",
        "Bọ Hung Đốm Vàng",
        "Kiến Quân Đội",
        "Ngài Báo Vàng",
        "Bướm Xanh Lục Bảo",
        "Thằn Lằn Da Báo Bão Tuyết",
        "Bọ Hung Trắng",
        "Ong Vò Vẽ",
        "Bướm Xanh Cỏ Nhạt",
        "Ốc Sên Bạch Ngọc"
      ],
      "specialties": [
        "Hoa Chuông Trắng",
        "Hoa Chuông Xanh",
        "Hoa Chuông Vàng",
        "Bụi Nam Thiên Trúc"
      ],
      "desc": ""
    },
    {
      "id": "little-pond-islet",
      "name": "Little Pond Islet",
      "viName": "Đảo Hồ Nhỏ",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "freshwater-fish",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Quế Đốm Đỏ",
        "Cá Mint Tetra",
        "Cá Burton Ấp Miệng",
        "Cá Killi Đuôi Lia",
        "Cá Chó Vây Đỏ",
        "Cá Koi Shiro Utsuri",
        "Cá Chuối Hoa",
        "Cá Ngân Long",
        "Cá Đuối Nước Ngọt Khổng Lồ",
        "Cá Pike Đốm Trắng",
        "Cá Pike Đốm Đen",
        "Cá Ngần",
        "Cá Garra"
      ],
      "specialties": [
        "Thược Dược Nhỏ Vàng"
      ],
      "desc": ""
    },
    {
      "id": "pinespring-islet",
      "name": "Pinespring Islet",
      "viName": "Đảo Suối Thông",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "specialty",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Quế Đốm Đỏ",
        "Cá Mint Tetra",
        "Cá Burton Ấp Miệng",
        "Cá Killi Đuôi Lia",
        "Cá Chó Vây Đỏ",
        "Cá Koi Shiro Utsuri",
        "Cá Chuối Hoa",
        "Cá Ngân Long",
        "Cá Đuối Nước Ngọt Khổng Lồ",
        "Cá Pike Đốm Trắng",
        "Cá Pike Đốm Đen",
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Rùa Đỏ Rực",
        "Ốc Núi Xanh",
        "Chuồn Chuồn Trán Xanh",
        "Bọ Hung Đốm Vàng",
        "Kiến Quân Đội",
        "Ngài Báo Vàng",
        "Bướm Xanh Lục Bảo",
        "Thằn Lằn Da Báo Bão Tuyết",
        "Cá Ngần",
        "Cá Garra",
        "Bọ Hung Trắng",
        "Ong Vò Vẽ",
        "Bướm Xanh Cỏ Nhạt",
        "Ốc Sên Bạch Ngọc"
      ],
      "specialties": [
        "Thông Đón Khách",
        "Adonis Băng Trắng"
      ],
      "desc": ""
    },
    {
      "id": "beach-islet",
      "name": "Beach Islet",
      "viName": "Đảo Bãi Biển",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "shore",
      "creatures": [
        "Tôm Thẻ Chân Trắng",
        "Dã Tràng Xấu Xí",
        "Nhum Biển Đốm",
        "Tôm Hùm Càng Rồng",
        "Sò Trái Tim",
        "Cua Đá Dẹt",
        "Tôm San Hô Sọc",
        "Cua Pha Lê",
        "Ốc Mượn Hồn Xanh Điện",
        "Bào Ngư Hoàng Kim",
        "Ghẹ Nhung",
        "Cua Cúm Núm",
        "Tôm Càng Biển Giả",
        "Hàu Gai",
        "Nhum Biển Lửa",
        "Bọ Biển Khổng Lồ",
        "Cua Đầu Hói Béo Ú"
      ],
      "specialties": [
        "Adonis Băng Trắng",
        "Bụi Nam Thiên Trúc"
      ],
      "desc": ""
    },
    {
      "id": "snowtide-islet",
      "name": "Snowtide Islet",
      "viName": "Đảo Sóng Tuyết",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "mixed-fish",
      "creatures": [
        "Cá Gạo Nhật Bản",
        "Cá Vược Bóng Tối",
        "Cá Quế Đốm Đỏ",
        "Cá Chạch Hoa",
        "Cá Mint Tetra",
        "Cá Burton Ấp Miệng",
        "Cá Killi Đuôi Lia",
        "Cá Chó Vây Đỏ",
        "Cá Koi Shiro Utsuri",
        "Cá Chuối Hoa",
        "Cá Ngân Long",
        "Cá Đuối Nước Ngọt Khổng Lồ",
        "Cá Pike Đốm Trắng",
        "Cá Pike Đốm Đen",
        "Cá Đuối Bướm Đuôi Hoa",
        "Cá Nẻ Xanh",
        "Cá Blanquillo Sọc",
        "Cá Đù Vàng",
        "Cá Hề",
        "Cá Dìa Hai Sọc",
        "Cá Hồi Vua",
        "Cá Bò Sườn Vàng",
        "Cá Thia Hai Màu",
        "Cá Bơn Báo",
        "Cá Lưỡi Trâu Hoa Báo",
        "Cá Đuối Đốm Xanh",
        "Cá Đuối Đốm Đen",
        "Cá Bơn Công",
        "Cá Ngừ Lưng Sẫm",
        "Cá Bàng Chài Đầu Cừu Vàng",
        "Cá Ngần",
        "Cá Garra",
        "Cá Bò Đuôi Hồng",
        "Cá Mú Cọp"
      ],
      "specialties": [
        "Adonis Băng Trắng",
        "Bụi Nam Thiên Trúc"
      ],
      "desc": ""
    },
    {
      "id": "snowy-boardwalk-islet",
      "name": "Snowy Boardwalk Islet",
      "viName": "Đảo Trạm Tuyết",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "gameplay",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Quế Đốm Đỏ",
        "Cá Mint Tetra",
        "Cá Burton Ấp Miệng",
        "Cá Killi Đuôi Lia",
        "Cá Chó Vây Đỏ",
        "Cá Koi Shiro Utsuri",
        "Cá Chuối Hoa",
        "Cá Ngân Long",
        "Cá Đuối Nước Ngọt Khổng Lồ",
        "Cá Pike Đốm Trắng",
        "Cá Pike Đốm Đen",
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Rùa Đỏ Rực",
        "Ốc Núi Xanh",
        "Chuồn Chuồn Trán Xanh",
        "Bọ Hung Đốm Vàng",
        "Kiến Quân Đội",
        "Ngài Báo Vàng",
        "Bướm Xanh Lục Bảo",
        "Thằn Lằn Da Báo Bão Tuyết",
        "Cá Ngần",
        "Cá Garra",
        "Bọ Hung Trắng",
        "Ong Vò Vẽ",
        "Bướm Xanh Cỏ Nhạt",
        "Ốc Sên Bạch Ngọc"
      ],
      "specialties": [
        "Thược Dược Nhỏ Vàng",
        "Bụi Nam Thiên Trúc"
      ],
      "desc": ""
    },
    {
      "id": "snowfield-islet",
      "name": "Snowfield Islet",
      "viName": "Đảo Đồng Tuyết",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "insect",
      "creatures": [
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Rùa Đỏ Rực",
        "Ốc Núi Xanh",
        "Chuồn Chuồn Trán Xanh",
        "Bọ Hung Đốm Vàng",
        "Kiến Quân Đội",
        "Ngài Báo Vàng",
        "Bướm Xanh Lục Bảo",
        "Thằn Lằn Da Báo Bão Tuyết",
        "Bọ Hung Trắng",
        "Ong Vò Vẽ",
        "Bướm Xanh Cỏ Nhạt",
        "Ốc Sên Bạch Ngọc"
      ],
      "specialties": [
        "Adonis Băng Trắng",
        "Bụi Nam Thiên Trúc"
      ],
      "desc": ""
    },
    {
      "id": "lobster-islet",
      "name": "Lobster Islet",
      "viName": "Đảo Tôm Hùm",
      "galaxy": "Hexia",
      "zone": "SEASON-OF-SNOWFALL-H84",
      "type": "shore",
      "creatures": [
        "Tôm Hùm Càng Rồng",
        "Sò Trái Tim",
        "Nhum Biển Tuxedo",
        "Tôm San Hô Sọc",
        "Cua Pha Lê",
        "Ốc Mượn Hồn Xanh Điện",
        "Bào Ngư Hoàng Kim",
        "Ghẹ Nhung",
        "Cua Cúm Núm",
        "Tôm Càng Biển Giả",
        "Hàu Gai",
        "Bọ Biển Khổng Lồ",
        "Cua Đầu Hói Béo Ú",
        "Tôm Thẻ Chân Trắng",
        "Dã Tràng Xấu Xí",
        "Nhum Biển Đốm"
      ],
      "specialties": [
        "Violet",
        "Violet Hồng"
      ],
      "desc": ""
    },
    {
      "id": "orevale-islet",
      "name": "Orevale Islet",
      "viName": "Đảo Khu Mỏ",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "Đảo Quặng",
      "creatures": [
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Kim Loại",
        "Bướm Giả Ngọc Hiếm Đỏ",
        "Bọ Cánh Cứng Goliath",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Hung Hoa"
      ],
      "specialties": [
        "Thạch Anh",
        "Quặng Sắt",
        "Quặng Goldflux",
        "Hoa Mười Giờ Tím"
      ],
      "desc": ""
    },
    {
      "id": "nightshore-islet",
      "name": "Nightshore Islet",
      "viName": "Đảo Bờ Đêm",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "specialty",
      "creatures": [
        "Cá Gạo Nhật Bản",
        "Cá Vược Bóng Tối",
        "Cá Ngọc Trai Đen",
        "Cá Hoàng Bảo Yến",
        "Cá Rắn Cỏ",
        "Cá Cichlid Công Xanh Neon",
        "Cá Pacu Bạo Chúa",
        "Cá Quế Đốm Đỏ",
        "Cá Chạch Hoa",
        "Cá Tetra Độc Dược",
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Kim Loại",
        "Bướm Giả Ngọc Hiếm Đỏ",
        "Bọ Cánh Cứng Goliath",
        "Bướm Cú",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Hung Hoa",
        "Ngài Ma"
      ],
      "specialties": [
        "Cây Huyết Rồng",
        "Hoa Mười Giờ Tím"
      ],
      "desc": ""
    },
    {
      "id": "orchard-islet",
      "name": "Orchard Islet",
      "viName": "Đảo Vườn Trái Cây",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "Đảo Nông Sản",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Ngọc Trai Đen",
        "Cá Hoàng Bảo Yến",
        "Cá Cichlid Công Xanh Neon",
        "Cá Pacu Bạo Chúa",
        "Cá Quế Đốm Đỏ",
        "Cá Tetra Bảy Màu",
        "Cá Tetra Độc Dược",
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Kim Loại",
        "Bướm Giả Ngọc Hiếm Đỏ",
        "Bọ Cánh Cứng Goliath",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Hung Hoa"
      ],
      "specialties": [
        "Bụi Hồng Sa Mạc",
        "Thanh Long",
        "Thanh Long Kỳ Dị",
        "Thanh Long Tươi Tốt"
      ],
      "desc": ""
    },
    {
      "id": "harborside-islet",
      "name": "Harborside Islet",
      "viName": "Đảo Bến Cảng",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "saltwater-fish",
      "creatures": [
        "Cá Đuối Bướm Đuôi Hoa",
        "Cá Nẻ Xanh",
        "Cá Đù Vàng",
        "Cá Đuôi Gai Vây Xanh",
        "Cá Bàng Chài Bốn Sọc",
        "Cá Ngừ Vây Vàng",
        "Cá Vẹt Cầu Vồng",
        "Cá Đuối Đuôi Roi",
        "Cá Hề",
        "Cá Dìa Hai Sọc"
      ],
      "specialties": [
        "Thanh Anh Lam"
      ],
      "desc": ""
    },
    {
      "id": "fence-islet",
      "name": "Fence Islet",
      "viName": "Đảo Hàng Rào",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "insect",
      "creatures": [
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Kim Loại",
        "Bướm Giả Ngọc Hiếm Đỏ",
        "Bọ Cánh Cứng Goliath",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Hung Hoa"
      ],
      "specialties": [
        "Bụi Thiên Điểu"
      ],
      "desc": ""
    },
    {
      "id": "cascade-islet",
      "name": "Cascade Islet",
      "viName": "Đảo Thác Cao",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "freshwater-fish",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Ngọc Trai Đen",
        "Cá Hoàng Bảo Yến",
        "Cá Cichlid Công Xanh Neon",
        "Cá Pacu Bạo Chúa",
        "Cá Quế Đốm Đỏ",
        "Cá Tetra Bảy Màu",
        "Cá Tetra Độc Dược"
      ],
      "specialties": [
        "Chuối Hoa Đỏ"
      ],
      "desc": ""
    },
    {
      "id": "cactus-islet",
      "name": "Cactus Islet",
      "viName": "Đảo Gai Xương Rồng",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "specialty",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Ngọc Trai Đen",
        "Cá Hoàng Bảo Yến",
        "Cá Cichlid Công Xanh Neon",
        "Cá Pacu Bạo Chúa",
        "Cá Quế Đốm Đỏ",
        "Cá Tetra Bảy Màu",
        "Cá Tetra Độc Dược",
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Kim Loại",
        "Bướm Giả Ngọc Hiếm Đỏ",
        "Bọ Cánh Cứng Goliath",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Hung Hoa"
      ],
      "specialties": [
        "Xương Rồng",
        "Chuối Hoa Đỏ"
      ],
      "desc": ""
    },
    {
      "id": "night-market-islet",
      "name": "Night Market Islet",
      "viName": "Đảo Chợ Đêm",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "shore",
      "creatures": [
        "Tôm Hùm Càng Rồng",
        "Sò Trái Tim",
        "Nhum Biển Tuxedo",
        "Tôm San Hô Sọc",
        "Sò Điệp Tím",
        "Tôm Đỏ Argentina",
        "Tôm Lạc Đà",
        "Tôm Tít Vằn",
        "Ốc Mượn Hồn Chân Dẹt",
        "Tôm Bọ Ngựa Công"
      ],
      "specialties": [
        "Chuối Hoa Đỏ"
      ],
      "desc": ""
    },
    {
      "id": "blue-cave-islet",
      "name": "Blue Cave Islet",
      "viName": "Đảo Hang Xanh",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "shore",
      "creatures": [
        "Tôm Hùm Càng Rồng",
        "Sò Trái Tim",
        "Cua Đá Dẹt",
        "Nhum Biển Lửa",
        "Tôm San Hô Sọc",
        "Sò Điệp Tím",
        "Tôm Đỏ Argentina",
        "Tôm Lạc Đà",
        "Tôm Tít Vằn",
        "Ốc Mượn Hồn Chân Dẹt"
      ],
      "specialties": [
        "Thanh Anh Lam"
      ],
      "desc": ""
    },
    {
      "id": "evenbuzz-islet",
      "name": "Evenbuzz Islet",
      "viName": "Đảo Dạ Trùng",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "insect",
      "creatures": [
        "Bọ Kabuto",
        "Bướm Xanh Thiên Thanh",
        "Bướm Phượng Xanh",
        "Bọ Cánh Cứng Săn Sâu Bướm",
        "Bọ Cánh Cứng Kim Loại",
        "Bướm Giả Ngọc Hiếm Đỏ",
        "Bọ Cánh Cứng Goliath",
        "Bướm Cú",
        "Bọ Rùa Đồng Tiền Xanh",
        "Bọ Cánh Cứng Thả Bom",
        "Bọ Hung Hoa",
        "Ngài Ma"
      ],
      "specialties": [
        "Thanh Anh Lam"
      ],
      "desc": ""
    },
    {
      "id": "claypot-islet",
      "name": "Claypot Islet",
      "viName": "Đảo Bình Gốm",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "gameplay",
      "creatures": [
        "Cá Mặt Trời",
        "Cá Gạo Nhật Bản",
        "Cá Hồi Đỏ",
        "Cá Ngọc Trai Đen",
        "Cá Hoàng Bảo Yến",
        "Cá Cichlid Công Xanh Neon",
        "Cá Pacu Bạo Chúa",
        "Cá Quế Đốm Đỏ",
        "Cá Tetra Bảy Màu",
        "Cá Tetra Độc Dược"
      ],
      "specialties": [
        "Hoa Mười Giờ Tím",
        "Thanh Anh Lam"
      ],
      "desc": ""
    },
    {
      "id": "little-jar-islet",
      "name": "Little Jar Islet",
      "viName": "Đảo Hũ Nhỏ",
      "galaxy": "Taffeh",
      "zone": "TAFFEH-T31",
      "type": "mixed-fish",
      "creatures": [
        "Cá Gạo Nhật Bản",
        "Cá Vược Bóng Tối",
        "Cá Ngọc Trai Đen",
        "Cá Hoàng Bảo Yến",
        "Cá Rắn Cỏ",
        "Cá Cichlid Công Xanh Neon",
        "Cá Pacu Bạo Chúa",
        "Cá Quế Đốm Đỏ",
        "Cá Chạch Hoa",
        "Cá Tetra Độc Dược",
        "Cá Đuối Bướm Đuôi Hoa",
        "Cá Nẻ Xanh",
        "Cá Blanquillo Sọc",
        "Cá Đù Vàng",
        "Cá Đuôi Gai Vây Xanh",
        "Cá Bàng Chài Bốn Sọc",
        "Cá Ngừ Vây Vàng",
        "Cá Đuối Đuôi Roi",
        "Cá Hề",
        "Cá Dìa Hai Sọc",
        "Cá Bơn Sọc Sừng"
      ],
      "specialties": [
        "Hoa Mười Giờ Tím"
      ],
      "desc": ""
    },
    {
      "id": "cloudslumber-islet",
      "name": "Encounter: Cloudslumber Islet",
      "viName": "Cơ Duyên - Đảo Giấc Ngủ Trên Mây",
      "galaxy": "Hexia",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "duskshore-islet",
      "name": "Encounter: Duskshore Islet",
      "viName": "Cơ Duyên - Đảo Biển Hoàng Hôn",
      "galaxy": "Hexia",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "home-of-yesteryear-islet",
      "name": "Encounter: Home of Yesteryear Islet",
      "viName": "Cơ Duyên - Đảo Cố Viên Xưa",
      "galaxy": "Hexia",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "improv-reel-islet",
      "name": "Encounter: Improv Reel Islet",
      "viName": "Cơ Duyên - Đảo Sân Khấu Ngẫu Hứng",
      "galaxy": "Hexia",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "fruit-laden-islet",
      "name": "Encounter: Fruit-Laden Islet",
      "viName": "Cơ Duyên - Đảo Trĩu Quả",
      "galaxy": "Taffeh",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "mineral-maze-islet",
      "name": "Encounter: Mineral Maze Islet",
      "viName": "Cơ Duyên - Đảo Quặng Đá Lạc Lối",
      "galaxy": "Taffeh",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "patrol-crossing-islet",
      "name": "Encounter: Patrol Crossing Islet",
      "viName": "Cơ Duyên - Đảo Giao Lộ Tuần Tra",
      "galaxy": "Taffeh",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    },
    {
      "id": "treelodge-islet",
      "name": "Encounter: Treelodge Islet",
      "viName": "Cơ Duyên - Đảo Hành Trình Cỏ Cây",
      "galaxy": "Taffeh",
      "zone": "ENCOUNTERS",
      "type": "encounter",
      "creatures": [],
      "specialties": [],
      "desc": ""
    }
  ],
  "furniture": [
    {
      "id": "diy-bench",
      "name": "DIY Bench",
      "viName": "Bàn Thủ Công",
      "category": "other",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1101_Furn_701gongjutai_shougongtuzhuo_b.webp"
    },
    {
      "id": "fabricart-stool",
      "name": "Fabricart Stool",
      "viName": "Ghế Đẩu Vuông Vải",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1128_Furn_102zuoyi_buyixiaofangdeng_b.webp"
    },
    {
      "id": "retro-sideboard",
      "name": "Retro Sideboard",
      "viName": "Tủ Cất Trữ Dài Phục Cổ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1132_Furn_105guizi_fuguchangtiaochuwugui_b.webp"
    },
    {
      "id": "fresh-start-dark-nightstand",
      "name": "Fresh Start Dark Nightstand",
      "viName": "Tủ Thấp Đậm Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1133_Furn_105guizi_chuangtouaigui_b.webp"
    },
    {
      "id": "corn-armchair",
      "name": "Corn Armchair",
      "viName": "Sofa Đơn Vàng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1138_Furn_102zuoyi_huangselanrenshafa_b.webp"
    },
    {
      "id": "wooden-trash-can",
      "name": "Wooden Trash Can",
      "viName": "Thùng Rác Gỗ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1140_Furn_601richang_lajitong_b.webp"
    },
    {
      "id": "red-phone-booth",
      "name": "Red Phone Booth",
      "viName": "Bốt Điện Thoại Đỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1141_Furn_604shizheng_dianhuating_b.webp"
    },
    {
      "id": "park-bench",
      "name": "Park Bench",
      "viName": "Ghế Dài Công Viên",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1142_Furn_102zuoyi_gongyuanchangdeng_b.webp"
    },
    {
      "id": "wooden-a-frame-chalkboard",
      "name": "Wooden A-Frame Chalkboard",
      "viName": "Bảng Đen Gỗ Nhỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1143_Furn_302dabaijian_huaban_b.webp"
    },
    {
      "id": "dark-phone-booth",
      "name": "Dark Phone Booth",
      "viName": "Bốt Điện Thoại Tối Màu",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1146_Furn_604shizheng_shensedianhuating_b.webp"
    },
    {
      "id": "minimalist-toaster",
      "name": "Minimalist Toaster",
      "viName": "Máy Nướng Bánh Mì Tối Giản",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1148_Furn_203chufang_mianbaoji_b.webp"
    },
    {
      "id": "gray-coffee-cup",
      "name": "Gray Coffee Cup",
      "viName": "Ly Cafe Xám",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1149_Furn_203chufang_kafeibei_b.webp"
    },
    {
      "id": "pink-white-ceramic-cup",
      "name": "Pink & White Ceramic Cup",
      "viName": "Cốc Gốm Trắng Hồng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1155_Furn_203chufang_tanshaotaocibei_b.webp"
    },
    {
      "id": "laptop",
      "name": "Laptop",
      "viName": "Laptop",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1162_Furn_202dianqi_bijibendiannao_b.webp"
    },
    {
      "id": "minimalist-water-dispenser",
      "name": "Minimalist Water Dispenser",
      "viName": "Máy Nước Uống Tối Giản",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1163_Furn_203chufang_yinshuiqi_b.webp"
    },
    {
      "id": "minimalist-microwave",
      "name": "Minimalist Microwave",
      "viName": "Lò Vi Sóng Tối Giản",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1164_Furn_203chufang_weibolu_b.webp"
    },
    {
      "id": "quill-pen-astrology-book",
      "name": "Quill Pen & Astrology Book",
      "viName": "Sách Vũ Trụ & Bút Lông",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1165_Furn_301xiaobaijian_yubixingkongshu_b.webp"
    },
    {
      "id": "chestnut-ceramic-toilet",
      "name": "Chestnut Ceramic Toilet",
      "viName": "Bồn Cầu Sứ Hạt Dẻ",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1166_Furn_204xiyu_banlimutaocimatong_b.webp"
    },
    {
      "id": "coolbreeze-ac",
      "name": "Coolbreeze AC",
      "viName": "Điều Hòa Gió Mát",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1167_Furn_401bigua_qinshuangkongtiao_b.webp"
    },
    {
      "id": "yellow-white-desktop-pc",
      "name": "Yellow & White Desktop PC",
      "viName": "Máy Tính Để Bàn Vàng Trắng",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1168_Elce_comp_youxi_baise_b.webp"
    },
    {
      "id": "yellow-white-pc-tower",
      "name": "Yellow & White PC Tower",
      "viName": "Thùng Máy Tính Vàng Trắng",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1171_Furn_202dianqi_diannaozhuji_b.webp"
    },
    {
      "id": "blue-mosaic-porcelain-bathtub",
      "name": "Blue Mosaic Porcelain Bathtub",
      "viName": "Bồn Tắm Sứ Khảm Xanh",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1175_Furn_204xiyu_lansepinhuaciyugang_b.webp"
    },
    {
      "id": "marble-square-table",
      "name": "Marble Square Table",
      "viName": "Bàn Vuông Cẩm Thạch",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1188_Furn_103zhuozi_dalishifangzhuo_b.webp"
    },
    {
      "id": "concrete-utility-pole",
      "name": "Concrete Utility Pole",
      "viName": "Cột Điện Bê Tông",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1194_Furn_604shizheng_dianxiangan_b.webp"
    },
    {
      "id": "pink-white-corner-cabinet",
      "name": "Pink & White Corner Cabinet",
      "viName": "Tủ Góc Trắng Hồng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1214_Furn_105guizi_fenbaizhuanjiaogui_b.webp"
    },
    {
      "id": "retro-orange-fridge",
      "name": "Retro Orange Fridge",
      "viName": "Tủ Lạnh Phục Cổ Vàng Cam",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1223_Furn_203chufang_juhuangfugubingxiang_b.webp"
    },
    {
      "id": "mocha-tv",
      "name": "Mocha TV",
      "viName": "Ti Vi Mocha",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1239_Furn_202dianqi_zongsedianshi_b.webp"
    },
    {
      "id": "pearl-white-curtains",
      "name": "Pearl-White Curtains",
      "viName": "Rèm Trắng Ngọc Trai",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1245_Furn_504chuanghu_zhenzhubaishalianchuang_b.webp"
    },
    {
      "id": "red-panda-cushioned-chair",
      "name": "Red Panda Cushioned Chair",
      "viName": "Ghế Đệm Gấu Trúc Nhỏ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1763_Furn_102zuoyi_xiaoxiongmaoruandianyi_b.webp"
    },
    {
      "id": "sunhalo-pendant-light",
      "name": "Sunhalo Pendant Light",
      "viName": "Đèn Treo Quầng Nắng Ấm",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1249_Furn_402dinggua_oufengchideng_b.webp"
    },
    {
      "id": "fruitwood-wall-mounted-shelf",
      "name": "Fruitwood Wall-Mounted Shelf",
      "viName": "Kệ Treo Tường Trái Cây",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1250_Furn_401bigua_ouyangqiangjia_b.webp"
    },
    {
      "id": "sunbeam-wall-clock",
      "name": "Sunbeam Wall Clock",
      "viName": "Đồng Hồ Treo Tường Mặt Trời",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1251_Furn_401bigua_riguangzhuomianxiaozhong_b.webp"
    },
    {
      "id": "harmonic-speaker-table",
      "name": "Harmonic Speaker Table",
      "viName": "Bàn Loa Giai Điệu",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1252_Furn_104jiazi_ouyangyinxiangzhuo_b.webp"
    },
    {
      "id": "darkwood-corner-cabinet",
      "name": "Darkwood Corner Cabinet",
      "viName": "Tủ Góc Gỗ Sậm",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1254_Furn_105guizi_xueyingsanjiaojiugui_b.webp"
    },
    {
      "id": "toasty-heater",
      "name": "Toasty Heater",
      "viName": "Máy Sưởi Nhỏ Ấm Áp",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1255_Furn_202dianqi_ouyangxiaodiannuan_b.webp"
    },
    {
      "id": "walnut-sink",
      "name": "Walnut Sink",
      "viName": "Lavabo Gỗ Óc Chó",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1256_Furn_204xiyu_hutaomuxishoutai_b.webp"
    },
    {
      "id": "daydream-folding-table",
      "name": "Daydream Folding Table",
      "viName": "Bàn Xếp Mộng Mơ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1257_Furn_103zhuozi_ouyangxiaobianji_b.webp"
    },
    {
      "id": "dusty-rose-range-hood",
      "name": "Dusty Rose Range Hood",
      "viName": "Máy Hút Mùi Bụi Hoa Hồng",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1258_Furn_401bigua_ouyangdaiguiyouyanji_b.webp"
    },
    {
      "id": "sunbeam-stove",
      "name": "Sunbeam Stove",
      "viName": "Bếp Nhỏ Mặt Trời",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1259_Furn_203chuju_riguangxiaozao_b.webp"
    },
    {
      "id": "sunbeam-pot",
      "name": "Sunbeam Pot",
      "viName": "Nồi Nhỏ Mặt Trời",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1260_Furn_203chufang_riguangxiaozhuguo_b.webp"
    },
    {
      "id": "dusky-pink-geometric-sideboard",
      "name": "Dusky Pink Geometric Sideboard",
      "viName": "Tủ Bên Hình Học Hồng Phấn",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1261_Furn_105guizi_ouyangaibiangui_b.webp"
    },
    {
      "id": "calacatta-gold-marble-sideboard",
      "name": "Calacatta Gold Marble Sideboard",
      "viName": "Tủ Phụ Đá Cẩm Thạch Vàng Lạnh",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1263_Furn_105guizi_oujinbiangui_b.webp"
    },
    {
      "id": "scarletwood-display-shelf",
      "name": "Scarletwood Display Shelf",
      "viName": "Kệ Trưng Bày Gỗ Cổ Hoa Đỏ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1266_Furn_105guizi_nuanyingwumuchenliejia_b.webp"
    },
    {
      "id": "ebony-standing-tv",
      "name": "Ebony Standing TV",
      "viName": "Tivi Gỗ Mun Đứng",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1268_Furn_202dianqi_hongmulishidianshiji_b.webp"
    },
    {
      "id": "firefly-night-ground-light",
      "name": "Firefly Night Ground Light",
      "viName": "Đèn Sàn Đom Đóm Đêm Tĩnh",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1269_Furn_201zhaoming_nuanyingmuwenluodideng_b.webp"
    },
    {
      "id": "echoes-of-yesterday-record-player",
      "name": "Echoes of Yesterday Record Player",
      "viName": "Máy Đĩa Ký Ức Hôm Qua",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1270_Furn_202dianqi_nuanyingheijiaochangpianji_b.webp"
    },
    {
      "id": "snow-white-porcelain-tea-set",
      "name": "Snow-White Porcelain Tea Set",
      "viName": "Bộ Ấm Trà Sứ Trắng Tuyết",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1271_Furn_203chufang_nuanyingbaicichajutao_b.webp"
    },
    {
      "id": "blue-white-stripe-wooden-sofa",
      "name": "Blue & White Stripe Wooden Sofa",
      "viName": "Sofa Gỗ Sọc Xanh Trắng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1273_Furn_102zuoyi_mubaitiaowenmushafa_b.webp"
    },
    {
      "id": "rainforest-rhapsody-table-lamp",
      "name": "Rainforest Rhapsody Table Lamp",
      "viName": "Đèn Bàn Rừng Mưa Cuồng Tưởng",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1274_Furn_201zhaoming_nuanyingwumutaideng_b.webp"
    },
    {
      "id": "rustic-mahogany-low-table",
      "name": "Rustic Mahogany Low Table",
      "viName": "Bàn Thấp Gỗ Gụ Mộc Mạc",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1275_Furn_103zhuozi_nuanyingwumuaiji_b.webp"
    },
    {
      "id": "refined-mahogany-long-table",
      "name": "Refined Mahogany Long Table",
      "viName": "Bàn Dài Gỗ Gụ Thanh Nhã",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1276_Furn_103zhuozi_nuanyingwumuchangji_b.webp"
    },
    {
      "id": "simple-rattan-cushion",
      "name": "Simple Rattan Cushion",
      "viName": "Đệm Tròn Mây Đan Đơn Giản",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1280_Furn_102zuoyi_nuanyingtengbianputuandian_b.webp"
    },
    {
      "id": "summer-vine-garden-table",
      "name": "Summer Vine Garden Table",
      "viName": "Bàn Trà Sân Vườn Mùa Hè",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1282_Furn_103zhuozi_lannatengbianyuanji_b.webp"
    },
    {
      "id": "white-macrame-tapestry",
      "name": "White Macrame Tapestry",
      "viName": "Thảm Treo Macrame Trắng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1283_Furn_401bigua_baisetengbianguatan_b.webp"
    },
    {
      "id": "agarwood-six-drawer-chest",
      "name": "Agarwood Six-Drawer Chest",
      "viName": "Tủ Sáu Ngăn Gỗ Trầm Hương",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1287_Furn_105guizi_lannadiaohualiudougui_b.webp"
    },
    {
      "id": "ornate-blossom-low-cabinet",
      "name": "Ornate Blossom Low Cabinet",
      "viName": "Tủ Thấp Hoa Lộng Lẫy",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1288_Furn_105guizi_lannadiaohuachuangtougui_b.webp"
    },
    {
      "id": "open-weave-basket",
      "name": "Open-Weave Basket",
      "viName": "Giỏ Mây Đan Rỗng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1289_Furn_205qingjie_lannaloukongmulou_b.webp"
    },
    {
      "id": "palm-breeze-rattan-side-table",
      "name": "Palm Breeze Rattan Side Table",
      "viName": "Bàn Mây Gió Cọ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1290_Furn_103zhuozi_fenhuiloukongliubianji_b.webp"
    },
    {
      "id": "scented-candlestick",
      "name": "Scented Candlestick",
      "viName": "Chân Nến Thơm",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1291_Furn_301xiaobaijian_lannahuangtongzhutai_b.webp"
    },
    {
      "id": "rattan-basket",
      "name": "Rattan Basket",
      "viName": "Giỏ Đựng Mây Đan",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1292_Furn_302dabaijian_lannatengbianzhiwukuang_b.webp"
    },
    {
      "id": "carved-wooden-screen",
      "name": "Carved Wooden Screen",
      "viName": "Bình Phong Gỗ Chạm Khắc",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1293_Furn_302dabaijian_lannadiaohuapingfeng_b.webp"
    },
    {
      "id": "brass-pagoda-stand",
      "name": "Brass Pagoda Stand",
      "viName": "Kệ Tháp Đồng Thau",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1294_Furn_302dabaijian_lannahuangtongbaotajia_b.webp"
    },
    {
      "id": "soft-glow-vintage-table-lamp",
      "name": "Soft Glow Vintage Table Lamp",
      "viName": "Đèn Bàn Cổ Điển Ánh Dịu",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1295_Furn_201zhaoming_lannahuangtongdapengtaideng_b.webp"
    },
    {
      "id": "pink-long-sofa",
      "name": "Pink Long Sofa",
      "viName": "Ghế Băng Sofa Sơn Hồng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1296_Furn_102zuoyi_fenhuishafachangyi_b.webp"
    },
    {
      "id": "rattan-armchair",
      "name": "Rattan Armchair",
      "viName": "Ghế Bành Mây Đan",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1297_Furn_102zuoyi_lannatengbianfushouyi_b.webp"
    },
    {
      "id": "verdant-black-ceramic-planter",
      "name": "Verdant Black Ceramic Planter",
      "viName": "Chậu Cây Gốm Đen Xanh Tươi",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1299_Furn_301xiaobaijian_lannaheitaobodianpenzai_b.webp"
    },
    {
      "id": "verdant-rattan-hanging-planter",
      "name": "Verdant Rattan Hanging Planter",
      "viName": "Cây Treo Mây Đan Xanh Tươi",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1300_Furn_402dinggua_lannatengbiandiaolan_b.webp"
    },
    {
      "id": "fresh-start-blinds",
      "name": "Fresh Start Blinds",
      "viName": "Mành Rèm Cuộc Sống Mới",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1358_Furn_504chuanghu_xinshenghuobaiyechuang_b.webp"
    },
    {
      "id": "radiant-moon-chair",
      "name": "Radiant Moon Chair",
      "viName": "Ghế Trăng Rực Sáng",
      "category": "basic",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1383_Furn_102zuoyi_canlanyueliangyi_b.webp"
    },
    {
      "id": "starburst-pendant",
      "name": "Starburst Pendant",
      "viName": "Phụ Kiện Điểm Sao",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1384_Furn_402dinggua_canlanbanxingdeng_b.webp"
    },
    {
      "id": "fresh-start-floral-bed",
      "name": "Fresh Start Floral Bed",
      "viName": "Giường Nhỏ Hương Hoa Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1385_Furn_1101chuang_xinshenghuohuayixiaochuang_b.webp"
    },
    {
      "id": "fresh-start-green-diamond-bed",
      "name": "Fresh Start Green Diamond Bed",
      "viName": "Giường Nhỏ Hình Thoi Xanh Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1386_Furn_1101chuang_xinshenghuolvlingxiaochuang_b.webp"
    },
    {
      "id": "vintage-red-mailbox",
      "name": "Vintage Red Mailbox",
      "viName": "Hộp Thư Phục Cổ Đỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1391_Furn_604shizheng_hongsefuguyoutong_b.webp"
    },
    {
      "id": "oldtown-utility-pole",
      "name": "Oldtown Utility Pole",
      "viName": "Cột Điện Phố Cổ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1399_Furn_604shizheng_jiushijiequdianxiangan_b.webp"
    },
    {
      "id": "country-wind-turbine",
      "name": "Country Wind Turbine",
      "viName": "Cối Xay Gió Trắng Giữa Đồng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1403_Furn_604shizheng_baisetianyefengche_b.webp"
    },
    {
      "id": "urban-street-blue-container",
      "name": "Urban Street Blue Container",
      "viName": "Container Xanh Ven Phố",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1404_Furn_604shizheng_tuyahongsejizhuangxiang_b.webp"
    },
    {
      "id": "metal-lightbox-stand",
      "name": "Metal Lightbox Stand",
      "viName": "Bảng Đèn Kim Loại",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1408_Furn_605shequ_yingyezhongdengxianglipai_b.webp"
    },
    {
      "id": "tv-shopping-billboard",
      "name": "TV Shopping Billboard",
      "viName": "Bảng Quảng Cáo Mua Sắm TV",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1409_Furn_604shizheng_heiselizhuguanggaopai_b.webp"
    },
    {
      "id": "ol-trusty-scarecrow",
      "name": "Ol' Trusty Scarecrow",
      "viName": "Bù Nhìn Canh Tác",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1411_Furn_604shizheng_maitianshaoniandaocaoren_b.webp"
    },
    {
      "id": "rustic-dog-house",
      "name": "Rustic Dog House",
      "viName": "Ổ Chó Mộc Mạc",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1413_Furn_601richang_yeququanwu_b.webp"
    },
    {
      "id": "fresh-honey-beehive",
      "name": "Fresh Honey Beehive",
      "viName": "Tổ Ong Mật Tươi",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1416_Furn_601richang_huamixinniangfengxiang_b.webp"
    },
    {
      "id": "bamboo-stream-water-feature",
      "name": "Bamboo Stream Water Feature",
      "viName": "Bệ Nước Chảy Hàng Tre",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1422_Furn_603yuanlin_zhujianliushuitai_b.webp"
    },
    {
      "id": "stop-info-board",
      "name": "Stop Info Board",
      "viName": "Bảng Thông Tin Điểm Dừng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1435_Furn_604shizheng_kuangshichezhanxinxipai_b.webp"
    },
    {
      "id": "star-string-lights",
      "name": "Star String Lights",
      "viName": "Cột Đèn Ngôi Sao",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1445_Furn_605shequ_wujiaoxingdengzhu_b.webp"
    },
    {
      "id": "fresh-start-mint-bed",
      "name": "Fresh Start Mint Bed",
      "viName": "Giường Con Bạc Hà Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1451_Furn_1101chuang_xinshenghuobohexiaochuang_b.webp"
    },
    {
      "id": "planette-globe",
      "name": "Planette Globe",
      "viName": "Quả Cầu Hành Tinh Nhỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1452_Furn_302dabaijian_xiaoxingqiuyanjiuyi_b.webp"
    },
    {
      "id": "stargazer-telescope",
      "name": "Stargazer Telescope",
      "viName": "Kính Viễn Vọng Quan Sát Bầu Trời",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1453_Furn_301xiaobaijian_guanqiongwangyuanjing_b.webp"
    },
    {
      "id": "striped-beach-lounger",
      "name": "Striped Beach Lounger",
      "viName": "Ghế Nằm Bãi Biển Sọc",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1489_Furn_101chuang_tiaowenshatantangyi_b.webp"
    },
    {
      "id": "teak-garden-lounger",
      "name": "Teak Garden Lounger",
      "viName": "Ghế Nằm Sân Vườn Gỗ Tếch",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1490_Furn_101chuang_youmutingyuantangyi_b.webp"
    },
    {
      "id": "mysterious-scholar-s-desk",
      "name": "Mysterious Scholar's Desk",
      "viName": "Bàn Sách Học Giả Huyền Học",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1491_Furn_103zhuozi_weiguangshikeshuzhuo_b.webp"
    },
    {
      "id": "cherrywood-floor-mirror",
      "name": "Cherrywood Floor Mirror",
      "viName": "Gương Sàn Gỗ Anh Đào",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1492_Furn_302dabaijian_weiguangluodijing_b.webp"
    },
    {
      "id": "fluttering-butterfly-mobile",
      "name": "Fluttering Butterfly Mobile",
      "viName": "Phụ Kiện Treo Điệp Ảnh Sống Động",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1494_Furn_401bigua_weiguangdieyingbigua_b.webp"
    },
    {
      "id": "naturalist-bookshelf",
      "name": "Naturalist Bookshelf",
      "viName": "Kệ Sách Nhà Tự Nhiên Học",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1495_Furn_104jiazi_weiguangshikeshujia_b.webp"
    },
    {
      "id": "stained-glass-floor-lamp",
      "name": "Stained Glass Floor Lamp",
      "viName": "Đèn Sàn Kính Màu",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1497_Furn_201zhaoming_weiguangdieyingdideng_b.webp"
    },
    {
      "id": "fresh-start-butterfly-bed",
      "name": "Fresh Start Butterfly Bed",
      "viName": "Giường Nhỏ Bướm Bay Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1498_Furn_1101chuang_xinshenghuodieyingxiaochuang_b.webp"
    },
    {
      "id": "flutterling-round-coffee-table",
      "name": "Flutterling Round Coffee Table",
      "viName": "Bàn Trà Tròn Bướm Bay",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1499_Furn_105guizi_weiguangxiuqibianzhuo_b.webp"
    },
    {
      "id": "red-oak-cushioned-chair",
      "name": "Red Oak Cushioned Chair",
      "viName": "Ghế Đơn Đệm Gỗ Sồi Đỏ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1501_Furn_102zuoyi_weiguangshikeyi_b.webp"
    },
    {
      "id": "glasswing-table-lamp",
      "name": "Glasswing Table Lamp",
      "viName": "Đèn Bàn Cánh Bướm Lưu Quang",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1503_Furn_201zhaoming_weiguangdieyingtaideng_b.webp"
    },
    {
      "id": "snowmelt-bookcase",
      "name": "Snowmelt Bookcase",
      "viName": "Tủ Sách Tuyết Ấm",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1504_Furn_104jiazi_nuanxueshugui_b.webp"
    },
    {
      "id": "snowmelt-book-crate",
      "name": "Snowmelt Book Crate",
      "viName": "Rương Sách Tuyết Ấm",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1505_Furn_104jiazi_nuanxueshuxiang_b.webp"
    },
    {
      "id": "snowmelt-umbrella-stand",
      "name": "Snowmelt Umbrella Stand",
      "viName": "Giá Để Ô Tuyết Ấm",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1506_Furn_301xiaobaijian_nuanxuesanjia_b.webp"
    },
    {
      "id": "frosted-ivy-potted-plant",
      "name": "Frosted Ivy Potted Plant",
      "viName": "Chậu Thường Xuân Phủ Sương",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1509_Furn_302dabaijian_xuemanlvluopengzai_b.webp"
    },
    {
      "id": "snowcone-plushie",
      "name": "Snowcone Plushie",
      "viName": "Búp Bê Snowcone",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1510_Furn_301xiaobaijian_xiaoxuemianhuawawa_b.webp"
    },
    {
      "id": "cherrywood-planet-box",
      "name": "Cherrywood Planet Box",
      "viName": "Hộp Hành Tinh Gỗ Anh Đào",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1511_Furn_301xiaobaijian_xueyingtiankongqiuxiang_b.webp"
    },
    {
      "id": "wooden-crossroads-signpost",
      "name": "Wooden Crossroads Signpost",
      "viName": "Biển Báo Ngã Tư Bằng Gỗ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1512_Furn_604shizheng_muwenjiaohuilupai_b.webp"
    },
    {
      "id": "sunflower-loveseat",
      "name": "Sunflower Loveseat",
      "viName": "Sofa Đôi Hoa Hướng Dương",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1513_Furn_102zuoyi_kuixushuangrenshafa_b.webp"
    },
    {
      "id": "glowspire-armchair",
      "name": "Glowspire Armchair",
      "viName": "Ghế Bành Chói Lóa",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1514_Furn_102zuoyi_yingyangfushouyi_b.webp"
    },
    {
      "id": "glowspire-round-table",
      "name": "Glowspire Round Table",
      "viName": "Bàn Tròn Lớn Chói Lóa",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1515_Furn_103zhuozi_yingyangdayuanzhuo_b.webp"
    },
    {
      "id": "glowspire-round-side-table",
      "name": "Glowspire Round Side Table",
      "viName": "Bàn Tròn Nhỏ Chói Lóa",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1516_Furn_103zhuozi_suilvxiaoyuanzhuo_b.webp"
    },
    {
      "id": "glowspire-round-seat",
      "name": "Glowspire Round Seat",
      "viName": "Ghế Tròn Nhỏ Chói Lóa",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1517_Furn_102zuoyi_suilvxiaoyuanyi_b.webp"
    },
    {
      "id": "afternoon-garden-table",
      "name": "Afternoon Garden Table",
      "viName": "Bàn Ăn Hoa Viên Chiều Tà",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1518_Furn_103zhuozi_wuhouhuayuancanzhuo_b.webp"
    },
    {
      "id": "floral-fabricart-sofa",
      "name": "Floral Fabricart Sofa",
      "viName": "Sofa Vải Hoa Nhí",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1519_Furn_102zuoyi_yikafushoushafa_b.webp"
    },
    {
      "id": "daisy-stool",
      "name": "Daisy Stool",
      "viName": "Ghế Tròn Nhỏ In Hoa",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1520_Furn_102zuoyi_yinhuaxiaoyuandeng_b.webp"
    },
    {
      "id": "floral-stool",
      "name": "Floral Stool",
      "viName": "Ghế Tròn Nhỏ Hoa Vỡ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1521_Furn_102zuoyi_huayuanxiaoyuandeng_b.webp"
    },
    {
      "id": "wheatfield-windmill",
      "name": "Wheatfield Windmill",
      "viName": "Cối Xay Gió Đồng Lúa Mì",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1522_Furn_604shizheng_maitiandafengche_b.webp"
    },
    {
      "id": "mushwood-round-table",
      "name": "Mushwood Round Table",
      "viName": "Bàn Tròn Lớn Gỗ Nấm",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1524_Furn_103zhuozi_gumudayuanzhuo_b.webp"
    },
    {
      "id": "mushwood-stool",
      "name": "Mushwood Stool",
      "viName": "Ghế Tròn Nhỏ Gỗ Nấm",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1525_Furn_102zuoyi_gumuxiaoyuandeng_b.webp"
    },
    {
      "id": "mushroom-meadow-floor-lamp",
      "name": "Mushroom Meadow Floor Lamp",
      "viName": "Đèn Sàn Nấm Nhỏ",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1526_Furn_201zhaoming_xiaogucaodideng_b.webp"
    },
    {
      "id": "watering-can-cacti",
      "name": "Watering Can Cacti",
      "viName": "Chậu Ấm Xương Rồng",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1527_Furn_301xiaobaijian_xianrenqiushuihupenzai_b.webp"
    },
    {
      "id": "yellowbloom-potted-cactus",
      "name": "Yellowbloom Potted Cactus",
      "viName": "Chậu Xương Rồng Hoa Vàng",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1528_Furn_301xiaobaijian_huanghuaxianrenqiupenzaizu_b.webp"
    },
    {
      "id": "bow-tied-cat",
      "name": "Bow-Tied Cat",
      "viName": "Mèo Thắt Nơ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1530_Furn_301xiaobaijian_jilingdaidemao_b.webp"
    },
    {
      "id": "persimmon-crowned-capybara",
      "name": "Persimmon-Crowned Capybara",
      "viName": "Capybara Đội Quả Hồng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1531_Furn_301xiaobaijian_dingshideshuitun_b.webp"
    },
    {
      "id": "research-telescope",
      "name": "Research Telescope",
      "viName": "Kính Thiên Văn Nghiên Cứu",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1533_Furn_301xiaobaijian_yuantiaowangyuanjing_b.webp"
    },
    {
      "id": "woodland-shutters",
      "name": "Woodland Shutters",
      "viName": "Mành Rèm Miền Hoang Dã",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1540_Furn_504chuanghu_yefengpucaochuang_b.webp"
    },
    {
      "id": "firstlight-flower-fastened-window",
      "name": "Firstlight Flower-Fastened Window",
      "viName": "Cửa Sổ Hoa Nắng Sớm",
      "category": "fixtures",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1541_Furn_504chuanghu_zhaomangxihuachuang_b.webp"
    },
    {
      "id": "cocoa-cookie-cabinet",
      "name": "Cocoa Cookie Cabinet",
      "viName": "Tủ Bánh Quy Ca Cao",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1542_Furn_203chufang_zhaomangchangchugui_b.webp"
    },
    {
      "id": "marigold-rug",
      "name": "Marigold Rug",
      "viName": "Thảm Tua Cúc Vạn Thọ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1545_Furn_303ditan_huangsehuasuiditan_b.webp"
    },
    {
      "id": "spring-bloom-round-chair",
      "name": "Spring Bloom Round Chair",
      "viName": "Ghế Tròn Xuân Nở Rộ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1546_Furn_102zuoyi_huangsehuadianyuanyi_b.webp"
    },
    {
      "id": "firstlight-kitchen-wall-cabinet",
      "name": "Firstlight Kitchen Wall Cabinet",
      "viName": "Tủ Treo Tường Nắng Sớm",
      "category": "basic",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1547_Furn_401bigua_zhaomangbiguachugui_b.webp"
    },
    {
      "id": "firstlight-table",
      "name": "Firstlight Table",
      "viName": "Bàn Ăn Nắng Sớm",
      "category": "basic",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1548_Furn_103zhuozi_zhaomangcanzhuo_b.webp"
    },
    {
      "id": "firstlight-kitchen-island",
      "name": "Firstlight Kitchen Island",
      "viName": "Bàn Đảo Bếp Nắng Sớm",
      "category": "basic",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1549_Furn_203chufang_zhaomangdaotai_b.webp"
    },
    {
      "id": "clementine-tea-set",
      "name": "Clementine Tea Set",
      "viName": "Bộ Ấm Trà Quýt",
      "category": "decor",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1550_Furn_203chufang_juzichahuzu_b.webp"
    },
    {
      "id": "double-cheese-sideboard",
      "name": "Double Cheese Sideboard",
      "viName": "Tủ Bàn Ăn Phô Mai Hai Tầng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1551_Furn_203chufang_zhaomangcanbiangui_b.webp"
    },
    {
      "id": "shimmering-porcelain-tea-cup",
      "name": "Shimmering Porcelain Tea Cup",
      "viName": "Cốc Sứ Lấp Lánh",
      "category": "decor",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1552_Furn_203chufang_liulitaocibei_b.webp"
    },
    {
      "id": "firstlight-prep-counter",
      "name": "Firstlight Prep Counter",
      "viName": "Bàn Sơ Chế Nắng Sớm",
      "category": "basic",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1553_Furn_203chufang_zhaomangbeicaitai_b.webp"
    },
    {
      "id": "caramel-pudding-bin",
      "name": "Caramel Pudding Bin",
      "viName": "Thùng Đồ Pudding Caramel",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1554_Furn_205qingjie_zhaomangzawutong_b.webp"
    },
    {
      "id": "firstlight-wall-mounted-utensil-rack",
      "name": "Firstlight Wall-Mounted Utensil Rack",
      "viName": "Kệ Chén Treo Tường Nắng Sớm",
      "category": "decor",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1555_Furn_401bigua_zhaomangbiguacanjujia_b.webp"
    },
    {
      "id": "afternoon-faceted-sideboard",
      "name": "Afternoon Faceted Sideboard",
      "viName": "Tủ Phụ Góc Cạnh Chiều Tà",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1556_Furn_105guizi_zhaomangsanjiaobiangui_b.webp"
    },
    {
      "id": "sunlit-pendant-light",
      "name": "Sunlit Pendant Light",
      "viName": "Đèn Nắng Ấm",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1557_Furn_402dinggua_zhaomangbolidingdeng_b.webp"
    },
    {
      "id": "firstlight-range-hood",
      "name": "Firstlight Range Hood",
      "viName": "Máy Hút Mùi Nắng Sớm",
      "category": "functional",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1558_Furn_401bigua_zhaomangyouyanji_b.webp"
    },
    {
      "id": "firstlight-dual-door-fridge",
      "name": "Firstlight Dual Door Fridge",
      "viName": "Tủ Lạnh 2 Cánh Nắng Sớm",
      "category": "functional",
      "setTheme": {
        "game": "Firstlight",
        "value": "Firstlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1559_Furn_203chufang_zhaomangshuangmenbingxiang_b.webp"
    },
    {
      "id": "honey-orange-sink",
      "name": "Honey Orange Sink",
      "viName": "Lavabo Cam Mật",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1560_Furn_204xiyu_zhaomangxishoutai_b.webp"
    },
    {
      "id": "cottage-tulip-cupboard",
      "name": "Cottage Tulip Cupboard",
      "viName": "Tủ Hoa Tulip Điền Viên",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1561_Furn_203chufang_zhaomangchugui_b.webp"
    },
    {
      "id": "light-wooden-divider",
      "name": "Light Wooden Divider",
      "viName": "Vách Ngăn Nan Dọc Gỗ Nhạt",
      "category": "fixtures",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1564_Furn_503jiegou_qianmuseshegegeban_b.webp"
    },
    {
      "id": "dawning-dew-shelf",
      "name": "Dawning Dew Shelf",
      "viName": "Kệ Tắm Nắng Mai",
      "category": "basic",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1565_Furn_104jiazi_mumangzhiwujia_b.webp"
    },
    {
      "id": "sunny-sideboard",
      "name": "Sunny Sideboard",
      "viName": "Tủ Phụ Dài Ánh Dương",
      "category": "basic",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1566_Furn_105guizi_mumangchangbiangui_b.webp"
    },
    {
      "id": "antique-bronze-showerhead",
      "name": "Antique Bronze Showerhead",
      "viName": "Vòi Sen Đồng Cổ",
      "category": "functional",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1567_Furn_401bigua_gutongsehuasa_b.webp"
    },
    {
      "id": "dawning-dew-shampoo-basket",
      "name": "Dawning Dew Shampoo Basket",
      "viName": "Giỏ Dầu Gội Tắm Nắng Mai",
      "category": "decor",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1568_Furn_204xiyu_mumangxiangbolan_b.webp"
    },
    {
      "id": "sunlit-glass-ceiling-light",
      "name": "Sunlit Glass Ceiling Light",
      "viName": "Đèn Trần Kính Ngày Nắng",
      "category": "functional",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1569_Furn_402dinggua_mumangbolidingdeng_b.webp"
    },
    {
      "id": "dawning-dew-toilet-paper-holder",
      "name": "Dawning Dew Toilet Paper Holder",
      "viName": "Giá Giấy Vệ Sinh Tắm Nắng Mai",
      "category": "decor",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1570_Furn_401bigua_mumangweishengzhijia_b.webp"
    },
    {
      "id": "dawning-dew-towel-rack",
      "name": "Dawning Dew Towel Rack",
      "viName": "Giá Treo Khăn Tắm Nắng Mai",
      "category": "decor",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1571_Furn_401bigua_mumangmaojinjia_b.webp"
    },
    {
      "id": "buttercup-diatomite-bath-mat",
      "name": "Buttercup Diatomite Bath Mat",
      "viName": "Thảm Tắm Đá Vàng",
      "category": "decor",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1572_Furn_303ditan_huangseguizaoditan_b.webp"
    },
    {
      "id": "floral-shower-curtain",
      "name": "Floral Shower Curtain",
      "viName": "Rèm Tắm Hoa Vỡ",
      "category": "functional",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1573_Furn_1606dimian_suihuayulian_b.webp"
    },
    {
      "id": "dawning-dew-mirror-cabinet",
      "name": "Dawning Dew Mirror Cabinet",
      "viName": "Tủ Gương Tắm Nắng Mai",
      "category": "basic",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1574_Furn_401bigua_mumangjinggui_b.webp"
    },
    {
      "id": "dawning-dew-bathtub",
      "name": "Dawning Dew Bathtub",
      "viName": "Bồn Tắm Tắm Nắng Mai",
      "category": "functional",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1575_Furn_204xiyu_mumangyugang_b.webp"
    },
    {
      "id": "dawning-dew-sink",
      "name": "Dawning Dew Sink",
      "viName": "Lavabo Tắm Nắng Mai",
      "category": "functional",
      "setTheme": {
        "game": "Dawning Dew",
        "value": "Dawning Dew"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1576_Furn_204xiyu_mumangxishoutai_b.webp"
    },
    {
      "id": "lush-summer-table-lamp",
      "name": "Lush Summer Table Lamp",
      "viName": "Đèn Bàn Sắc Xanh Mùa Hè",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1577_Furn_201zhaoming_qingzhitaideng_b.webp"
    },
    {
      "id": "woodland-desk",
      "name": "Woodland Desk",
      "viName": "Bàn Sách Rừng Xanh",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1578_Furn_103zhuozi_qingzhishuzhuo_b.webp"
    },
    {
      "id": "trailing-vine-wind-chime",
      "name": "Trailing Vine Wind Chime",
      "viName": "Chuông Gió Dây Leo Rủ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1579_Furn_402dinggua_qingzhifengyeling_b.webp"
    },
    {
      "id": "grainharvester-s-haystacks",
      "name": "Grainharvester's Haystacks",
      "viName": "Đống Rơm Gặt Lúa Mạch",
      "category": "decor",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1584_Furn_603yuanlin_shisuimaicaoduo_b.webp"
    },
    {
      "id": "grainharvester-s-sundown-swing",
      "name": "Grainharvester's Sundown Swing",
      "viName": "Xích Đu Hoàng Hôn Gặt Hái",
      "category": "basic",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1585_Furn_102zuoyi_shisuihuanghunqiuqian_b.webp"
    },
    {
      "id": "grainharvester-s-heart-shaped-charm",
      "name": "Grainharvester's Heart-Shaped Charm",
      "viName": "Dây Treo Trái Tim Gặt Hái",
      "category": "decor",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1586_Furn_401bigua_shisuixinxingguashi_b.webp"
    },
    {
      "id": "grainharvester-s-chair",
      "name": "Grainharvester's Chair",
      "viName": "Ghế Gặt Hái",
      "category": "basic",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1587_Furn_102zuoyi_shihuiyi_b.webp"
    },
    {
      "id": "grainharvester-s-bench",
      "name": "Grainharvester's Bench",
      "viName": "Ghế Băng Gặt Hái",
      "category": "basic",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1588_Furn_102zuoyi_shisuichangyi_b.webp"
    },
    {
      "id": "grainharvester-s-table",
      "name": "Grainharvester's Table",
      "viName": "Bàn Vuông Gặt Hái",
      "category": "basic",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1590_Furn_103zhuozi_shihuifangzhuo_b.webp"
    },
    {
      "id": "grainharvester-s-streetlamp",
      "name": "Grainharvester's Streetlamp",
      "viName": "Đèn Đường Gặt Hái",
      "category": "functional",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1591_Furn_201zhaoming_shisuiludeng_b.webp"
    },
    {
      "id": "windwhisper-creek-waterwheel",
      "name": "Windwhisper Creek Waterwheel",
      "viName": "Guồng Nước Suối Lặng Nghe",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1592_Furn_603yuanlin_fengjingtingxiliushuiche_b.webp"
    },
    {
      "id": "grainharvester-s-parasol",
      "name": "Grainharvester's Parasol",
      "viName": "Ô Gặt Hái",
      "category": "decor",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1593_Furn_601richang_shisuiyangsan_b.webp"
    },
    {
      "id": "wildwinds-sofa",
      "name": "Wildwinds Sofa",
      "viName": "Sofa Gió Rừng",
      "category": "basic",
      "setTheme": {
        "game": "Wildwinds Reedgrass",
        "value": "Wildwinds Reedgrass"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1597_Furn_102zuoyi_yefengshafa_b.webp"
    },
    {
      "id": "woodland-cubby-shelf",
      "name": "Woodland Cubby Shelf",
      "viName": "Tủ Caro Miền Hoang Dã",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1598_Furn_105guizi_yefenggezigui_b.webp"
    },
    {
      "id": "golden-daikabutomaru-statue",
      "name": "Golden Daikabutomaru Statue",
      "viName": "Tượng Daikabutomaru Vàng",
      "category": "decor",
      "setTheme": {
        "game": "Wildwinds Reedgrass",
        "value": "Wildwinds Reedgrass"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1599_Furn_301xiaobaijian_huangjindadouwandiaoxiang_b.webp"
    },
    {
      "id": "wildwinds-bed",
      "name": "Wildwinds Bed",
      "viName": "Giường Gió Rừng",
      "category": "basic",
      "setTheme": {
        "game": "Wildwinds Reedgrass",
        "value": "Wildwinds Reedgrass"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1600_Furn_101chuang_yefengchuang_b.webp"
    },
    {
      "id": "wildwinds-terrarium",
      "name": "Wildwinds Terrarium",
      "viName": "Bể Tiểu Cảnh Gió Rừng",
      "category": "basic",
      "setTheme": {
        "game": "Wildwinds Reedgrass",
        "value": "Wildwinds Reedgrass"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1601_Furn_105guizi_yefengziransiyanggui_b.webp"
    },
    {
      "id": "wildwinds-artwork-set",
      "name": "Wildwinds Artwork Set",
      "viName": "Bộ Tranh Gió Rừng",
      "category": "decor",
      "setTheme": {
        "game": "Wildwinds Reedgrass",
        "value": "Wildwinds Reedgrass"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1602_Furn_401bigua_yefengfengqinghuazu_b.webp"
    },
    {
      "id": "harvestsong-bamboo-bed",
      "name": "Harvestsong Bamboo Bed",
      "viName": "Giường Tre Điệu Mùa Bội Thu",
      "category": "basic",
      "setTheme": {
        "game": "Harvestsong",
        "value": "Harvestsong"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1607_Furn_101chuang_tingfengnianzhuguochuang_b.webp"
    },
    {
      "id": "harvestsong-tea-table",
      "name": "Harvestsong Tea Table",
      "viName": "Bàn Trà Điệu Mùa Bội Thu",
      "category": "basic",
      "setTheme": {
        "game": "Harvestsong",
        "value": "Harvestsong"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1608_Furn_103zhuozi_tingfengnianchaji_b.webp"
    },
    {
      "id": "golden-bamboo-screen",
      "name": "Golden Bamboo Screen",
      "viName": "Bình Phong Tre Vàng Bóng Biếc",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1609_Furn_302dabaijian_tingfengnianzhupingfeng_b.webp"
    },
    {
      "id": "harvestsong-window",
      "name": "Harvestsong Window",
      "viName": "Cửa Sổ Điệu Mùa Bội Thu",
      "category": "fixtures",
      "setTheme": {
        "game": "Harvestsong",
        "value": "Harvestsong"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1610_Furn_504chuanghu_tingfengnianxiaoxuanchuang_b.webp"
    },
    {
      "id": "harvestsong-bamboo-leaves-curtain",
      "name": "Harvestsong Bamboo Leaves Curtain",
      "viName": "Rèm Tre Điệu Mùa Bội Thu",
      "category": "fixtures",
      "setTheme": {
        "game": "Harvestsong",
        "value": "Harvestsong"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1611_Furn_402dinggua_tingfengnianzhuyelian_b.webp"
    },
    {
      "id": "harvestsong-bamboo-chair",
      "name": "Harvestsong Bamboo Chair",
      "viName": "Ghế Tre Điệu Mùa Bội Thu",
      "category": "basic",
      "setTheme": {
        "game": "Harvestsong",
        "value": "Harvestsong"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1612_Furn_102zuoyi_tingfengnianzhuyi_b.webp"
    },
    {
      "id": "jade-bamboo-canopy",
      "name": "Jade Bamboo Canopy",
      "viName": "Rèm Giường Bóng Tre Xanh",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1613_Furn_402dinggua_tingfengnianzhuguochuanglian_b.webp"
    },
    {
      "id": "fresh-start-cherry-bed",
      "name": "Fresh Start Cherry Bed",
      "viName": "Giường Nhỏ Quả Ngọt Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1618_Furn_1101chuang_xinshenghuotianguoxiaochuang_b.webp"
    },
    {
      "id": "crystal-display-case",
      "name": "Crystal Display Case",
      "viName": "Tủ Sưu Tầm Tinh Thạch",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1619_Furn_105guizi_banlanyinghuokuanggui_b.webp"
    },
    {
      "id": "fluorite-wall-lamp",
      "name": "Fluorite Wall Lamp",
      "viName": "Đèn Tường Huỳnh Thạch",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1620_Furn_201zhaoming_yingxueyanbideng_b.webp"
    },
    {
      "id": "azure-vein-sofa",
      "name": "Azure Vein Sofa",
      "viName": "Sofa Mạch Khoáng Xanh Lam",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1621_Furn_102zuoyi_banlanyinghuoshafa_b.webp"
    },
    {
      "id": "icy-fluorite-crystal-set",
      "name": "Icy Fluorite Crystal Set",
      "viName": "Bộ Tinh Thể Huỳnh Thạch Tuyết Thô",
      "category": "decor",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1622_Furn_301xiaobaijian_yingshiyuankuangzu_b.webp"
    },
    {
      "id": "fluffy-clouds-window",
      "name": "Fluffy Clouds Window",
      "viName": "Cửa Sổ Nhỏ Mây Bồng",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1623_Furn_504chuanghu_banlanjingshuochuang_b.webp"
    },
    {
      "id": "glacial-cloudstone-table",
      "name": "Glacial Cloudstone Table",
      "viName": "Bàn Đá Thô Băng Xuyên Lưu Vân",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1624_Furn_103zhuozi_banlanyunwenshizhuo_b.webp"
    },
    {
      "id": "cloudherder-s-lounger",
      "name": "Cloudherder's Lounger",
      "viName": "Ghế Nằm Mây Lững Lờ",
      "category": "basic",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1627_Furn_101chuang_muliuyuntangyi_b.webp"
    },
    {
      "id": "cloudherder-s-handicraft-table",
      "name": "Cloudherder's Handicraft Table",
      "viName": "Bàn Thủ Công Mây Lững Lờ",
      "category": "basic",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1628_Furn_103zhuozi_muliuyunshougongzhuo_b.webp"
    },
    {
      "id": "cloudherder-s-hatmaking-chest",
      "name": "Cloudherder's Hatmaking Chest",
      "viName": "Rương Làm Mũ Mây Lững Lờ",
      "category": "basic",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1629_Furn_106xiangzi_muliuyunzhimaoxiang_b.webp"
    },
    {
      "id": "cloudherder-s-chair",
      "name": "Cloudherder's Chair",
      "viName": "Ghế Tròn Mây Lững Lờ",
      "category": "basic",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1630_Furn_102zuoyi_muliuyunyuanyi_b.webp"
    },
    {
      "id": "cloudherder-s-veil-window",
      "name": "Cloudherder's Veil Window",
      "viName": "Cửa Sổ Voan Mây Lững Lờ",
      "category": "fixtures",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1631_Furn_504chuanghu_muliuyunxiabuchuang_b.webp"
    },
    {
      "id": "cloudherder-s-veil-drapery",
      "name": "Cloudherder's Veil Drapery",
      "viName": "Rèm Voan Mây Lững Lờ",
      "category": "decor",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1632_Furn_402dinggua_muliuyunxiabuweiman_b.webp"
    },
    {
      "id": "meadow-bloom-sofa",
      "name": "Meadow Bloom Sofa",
      "viName": "Sofa Hoa Nhỏ Đồng Nội",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1633_Furn_102zuoyi_muliuyunshafa_b.webp"
    },
    {
      "id": "ginkgo-leaf-bench",
      "name": "Ginkgo Leaf Bench",
      "viName": "Ghế Băng Lá Ngân Hạnh",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1636_Furn_102zuoyi_yinxingyechangyi_b.webp"
    },
    {
      "id": "cream-recycling-bin",
      "name": "Cream Recycling Bin",
      "viName": "Thùng Tái Chế Vàng Nhạt",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1637_Furn_601richang_qianhuangxunhuanhuishouxiang_b.webp"
    },
    {
      "id": "walnut-clock",
      "name": "Walnut Clock",
      "viName": "Đồng Hồ Treo Tường Gỗ Óc Chó",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1638_Furn_401bigua_hutaomuguazhong_b.webp"
    },
    {
      "id": "bloomleaf-wall-painting-set",
      "name": "Bloomleaf Wall Painting Set",
      "viName": "Bộ Tranh Hoa Cỏ Thơm",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1639_Furn_401bigua_fangcaohuaguahuazu_b.webp"
    },
    {
      "id": "star-engraved-desktop-photo-frame-set",
      "name": "Star-Engraved Desktop Photo Frame Set",
      "viName": "Bộ Khung Hình Khắc Sao",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1640_Furn_301xiaobaijian_xingkezhuomianxiangkuangzu_b.webp"
    },
    {
      "id": "winter-jasmine-tissue-box",
      "name": "Winter Jasmine Tissue Box",
      "viName": "Hộp Khăn Giấy Hoa Xuân",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1641_Furn_301xiaobaijian_yingchunhuachouzhihe_b.webp"
    },
    {
      "id": "pink-windowview-calendar",
      "name": "Pink Windowview Calendar",
      "viName": "Lịch Để Bàn Cửa Sổ Hồng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1642_Furn_301xiaobaijian_fensechuangwaitaili_b.webp"
    },
    {
      "id": "blue-daisy-kettle",
      "name": "Blue Daisy Kettle",
      "viName": "Bình Tưới Cúc Dại Xanh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1643_Furn_203chufang_lansechujushuihu_b.webp"
    },
    {
      "id": "maizeglow-radio",
      "name": "Maizeglow Radio",
      "viName": "Radio Vàng Ấm",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1646_Furn_202dianqi_nuanhuangshouyinji_b.webp"
    },
    {
      "id": "fresh-start-light-nightstand",
      "name": "Fresh Start Light Nightstand",
      "viName": "Tủ Thấp Nhạt Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1647_Furn_105guizi_xinshenghuoqianseaigui_b.webp"
    },
    {
      "id": "fresh-start-orange-bed",
      "name": "Fresh Start Orange Bed",
      "viName": "Giường Con Vàng Cam Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1648_Furn_101chuang_xinshenghuojuhuangxiaochuang_b.webp"
    },
    {
      "id": "fresh-start-orange-stool",
      "name": "Fresh Start Orange Stool",
      "viName": "Ghế Đẩu Vuông Vàng Cam Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1649_Furn_102zuoyi_xinshenghuojuhuangfangdeng_b.webp"
    },
    {
      "id": "fresh-start-ink-gray-bed",
      "name": "Fresh Start Ink-Gray Bed",
      "viName": "Giường Con Xám Đen Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1650_Furn_101chuang_xinshenghuomohuixiaochuang_b.webp"
    },
    {
      "id": "fresh-start-ink-gray-stool",
      "name": "Fresh Start Ink-Gray Stool",
      "viName": "Ghế Đẩu Vuông Xám Đen Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1651_Furn_102zuoyi_xinshenghuomohuifangdeng_b.webp"
    },
    {
      "id": "fresh-start-ink-gray-nightstand",
      "name": "Fresh Start Ink-Gray Nightstand",
      "viName": "Tủ Thấp Xám Đen Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1652_Furn_105guizi_xinshenghuomohuiaigui_b.webp"
    },
    {
      "id": "fresh-start-sky-blue-bed",
      "name": "Fresh Start Sky Blue Bed",
      "viName": "Giường Con Xanh Trời Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1653_Furn_101chuang_xinshenghuotianlanxiaochuang_b.webp"
    },
    {
      "id": "fresh-start-sky-blue-stool",
      "name": "Fresh Start Sky Blue Stool",
      "viName": "Ghế Đẩu Vuông Xanh Trời Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1654_Furn_102zuoyi_xinshenghuotianlanfangdeng_b.webp"
    },
    {
      "id": "fresh-start-sky-blue-nightstand",
      "name": "Fresh Start Sky Blue Nightstand",
      "viName": "Tủ Thấp Xanh Trời Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1655_Furn_105guizi_xinshenghuotianlanaigui_b.webp"
    },
    {
      "id": "fresh-start-lavender-bed",
      "name": "Fresh Start Lavender Bed",
      "viName": "Giường Con Lavender Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1656_Furn_101chuang_xinshenghuotengzixiaochuang_b.webp"
    },
    {
      "id": "fresh-start-lavender-stool",
      "name": "Fresh Start Lavender Stool",
      "viName": "Ghế Đẩu Vuông Lavender Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1657_Furn_102zuoyi_xinshenghuotengzifangdeng_b.webp"
    },
    {
      "id": "fresh-start-lavender-nightstand",
      "name": "Fresh Start Lavender Nightstand",
      "viName": "Tủ Thấp Lavender Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1658_Furn_105guizi_xinshenghuotengziaigui_b.webp"
    },
    {
      "id": "handmade-black-cat-plushie",
      "name": "Handmade Black Cat Plushie",
      "viName": "Mèo Đen Bông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1659_Furn_302dabaijian_shouzuowuheimaowanou_b.webp"
    },
    {
      "id": "handmade-gentleman-cat-plushie",
      "name": "Handmade Gentleman Cat Plushie",
      "viName": "Mèo Quý Ông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1660_Furn_302dabaijian_shouzuoshenshimaowanou_b.webp"
    },
    {
      "id": "handmade-gray-cat-plushie",
      "name": "Handmade Gray Cat Plushie",
      "viName": "Mèo Xám Bông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1661_Furn_302dabaijian_shouzuoxiaohuimaowanou_b.webp"
    },
    {
      "id": "handmade-ginger-cat-plushie",
      "name": "Handmade Ginger Cat Plushie",
      "viName": "Mèo Vàng Bông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1662_Furn_302dabaijian_shouzuoxiaohuangmaowanou_b.webp"
    },
    {
      "id": "handmade-calico-cat-plushie",
      "name": "Handmade Calico Cat Plushie",
      "viName": "Mèo Tam Thể Bông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1663_Furn_302dabaijian_shouzuosanhuamaowanou_b.webp"
    },
    {
      "id": "handmade-ginger-tabby-cat-plushie",
      "name": "Handmade Ginger Tabby Cat Plushie",
      "viName": "Mèo Sọc Cam Bông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1664_Furn_302dabaijian_shouzuojuwenmaowanou_b.webp"
    },
    {
      "id": "handmade-siamese-cat-plushie",
      "name": "Handmade Siamese Cat Plushie",
      "viName": "Mèo Xiêm Bông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1665_Furn_302dabaijian_shouzuoheiluomaowanou_b.webp"
    },
    {
      "id": "handmade-tabby-cat-plushie",
      "name": "Handmade Tabby Cat Plushie",
      "viName": "Mèo Vằn Bông Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1666_Furn_302dabaijian_shouzuohubanmaowanou_b.webp"
    },
    {
      "id": "handmade-pink-capybara-plushie",
      "name": "Handmade Pink Capybara Plushie",
      "viName": "Capybara Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1667_Furn_301xiaobaijian_shouzuofenshuitunwanou_b.webp"
    },
    {
      "id": "handmade-blue-capybara-plushie",
      "name": "Handmade Blue Capybara Plushie",
      "viName": "Capybara Xanh Handmade",
      "category": "decor",
      "setTheme": {
        "game": "Medowlyn's Handmade Plushie Shop",
        "value": "Medowlyn's Handmade Plushie Shop"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1668_Furn_301xiaobaijian_shouzuolanshuitunwanou_b.webp"
    },
    {
      "id": "fresh-start-mint-stool",
      "name": "Fresh Start Mint Stool",
      "viName": "Ghế Đẩu Vuông Bạc Hà Cuộc Sống Mới",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1669_Furn_102zuoyi_xinshenghuobohefangdeng_b.webp"
    },
    {
      "id": "stock-wall-art",
      "name": "Stock Wall Art",
      "viName": "Tranh Violet",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1670_Furn_401bigua_ziluolanguahua_b.webp"
    },
    {
      "id": "yellow-dwarf-dahlia-wall-art",
      "name": "Yellow Dwarf Dahlia Wall Art",
      "viName": "Tranh Thược Dược Nhỏ Vàng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1671_Furn_401bigua_huangxiaolihuaguahua_b.webp"
    },
    {
      "id": "white-bellflower-wall-art",
      "name": "White Bellflower Wall Art",
      "viName": "Tranh Hoa Chuông Trắng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1672_Furn_401bigua_baifenglingcaoguahua_b.webp"
    },
    {
      "id": "teal-bellflower-wall-art",
      "name": "Teal Bellflower Wall Art",
      "viName": "Tranh Hoa Chuông Xanh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1673_Furn_401bigua_qingfenglingcaoguahua_b.webp"
    },
    {
      "id": "pink-mooncycle-rose-wall-art",
      "name": "Pink Mooncycle Rose Wall Art",
      "viName": "Tranh Nguyệt Quý Hồng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1674_Furn_401bigua_fenyuejiguahua_b.webp"
    },
    {
      "id": "azure-metallic-hedge-blue-wall-art",
      "name": "Azure Metallic Hedge Blue Wall Art",
      "viName": "Tranh Bướm Xanh Thiên Thanh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1675_Furn_401bigua_liulixiaohuidieguahua_b.webp"
    },
    {
      "id": "common-bluebottle-wall-art",
      "name": "Common Bluebottle Wall Art",
      "viName": "Tranh Bướm Phượng Xanh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1676_Furn_401bigua_qingdaifengdieguahua_b.webp"
    },
    {
      "id": "redbase-jezebel-wall-art",
      "name": "Redbase Jezebel Wall Art",
      "viName": "Tranh Bướm Loang Báo Hỷ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1679_Furn_401bigua_baoxifenbandieguahua_b.webp"
    },
    {
      "id": "maizeglow-potted-plant",
      "name": "Maizeglow Potted Plant",
      "viName": "Chậu Cây Vàng Ấm",
      "category": "greenery",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1680_Furn_302dabaijian_nuanhuangxincaopenzai_b.webp"
    },
    {
      "id": "maizeglow-floor-mirror",
      "name": "Maizeglow Floor Mirror",
      "viName": "Gương Thay Đồ Vàng Ấm",
      "category": "decor",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1681_Furn_302dabaijian_nuanhuangchuanyijing_b.webp"
    },
    {
      "id": "march-plum-rug",
      "name": "March Plum Rug",
      "viName": "Thảm Mận Tháng Ba",
      "category": "decor",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1682_Furn_303ditan_sanyueliditan_b.webp"
    },
    {
      "id": "maizeglow-square-stool",
      "name": "Maizeglow Square Stool",
      "viName": "Ghế Đẩu Vuông Vàng Ấm",
      "category": "basic",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1683_Furn_102zuoyi_nuanhuangfangdeng_b.webp"
    },
    {
      "id": "maizeglow-wooden-square-table",
      "name": "Maizeglow Wooden Square Table",
      "viName": "Bàn Gỗ Vuông Vàng Ấm",
      "category": "basic",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1684_Furn_103zhuozi_nuanhuangmufangzhuo_b.webp"
    },
    {
      "id": "maizeglow-bed",
      "name": "Maizeglow Bed",
      "viName": "Giường Con Vàng Ấm",
      "category": "basic",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1685_Furn_101chuang_nuanhuangxiaochuang_b.webp"
    },
    {
      "id": "maizeglow-table-lamp",
      "name": "Maizeglow Table Lamp",
      "viName": "Đèn Bàn Vàng Ấm",
      "category": "functional",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1686_Furn_201zhaoming_nuanhuangtaideng_b.webp"
    },
    {
      "id": "maizeglow-wooden-wall-clock",
      "name": "Maizeglow Wooden Wall Clock",
      "viName": "Đồng Hồ Gỗ Vàng Ấm",
      "category": "functional",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1687_Furn_401bigua_nuanhuangmuguazhong_b.webp"
    },
    {
      "id": "maizeglow-round-table",
      "name": "Maizeglow Round Table",
      "viName": "Bàn Tròn Lớn Vàng Ấm",
      "category": "basic",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1688_Furn_103zhuozi_nuanhuangdayuanzhuo_b.webp"
    },
    {
      "id": "maizeglow-wooden-desk",
      "name": "Maizeglow Wooden Desk",
      "viName": "Bàn Sách Gỗ Vàng Ấm",
      "category": "basic",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1689_Furn_103zhuozi_nuanhuangmushuzhuo_b.webp"
    },
    {
      "id": "maizeglow-wooden-chair",
      "name": "Maizeglow Wooden Chair",
      "viName": "Ghế Gỗ Vuông Vàng Ấm",
      "category": "basic",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1690_Furn_102zuoyi_nuanhuangmufangyi_b.webp"
    },
    {
      "id": "maizeglow-wooden-bedside-table",
      "name": "Maizeglow Wooden Bedside Table",
      "viName": "Tủ Gỗ Thấp Vàng Ấm",
      "category": "basic",
      "setTheme": {
        "game": "Cozy Home",
        "value": "Cozy Home"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1691_Furn_105guizi_nuanhuangmuaigui_b.webp"
    },
    {
      "id": "ebony-green-floral-rug",
      "name": "Ebony & Green Floral Rug",
      "viName": "Thảm Tua Hoa Đen Xanh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1708_Furn_303ditan_helvhuasuiditan_b.webp"
    },
    {
      "id": "lunar-far-side-ball-chair",
      "name": "Lunar Far Side Ball Chair",
      "viName": "Ghế Hình Cầu Mặt Sau Mặt Trăng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1713_Furn_102zuoyi_canlanxingbanqiuyi_b.webp"
    },
    {
      "id": "golden-orb-floor-lamp",
      "name": "Golden Orb Floor Lamp",
      "viName": "Đèn Sàn Sao Lấp Lánh",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1714_Furn_302dabaijian_canlanxingluodifeng_b.webp"
    },
    {
      "id": "potted-daisy",
      "name": "Potted Daisy",
      "viName": "Chậu Cúc Dại",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1740_Furn_1601lvzhi_chujupenzai_b.webp"
    },
    {
      "id": "potted-mooncycle-rose",
      "name": "Potted Mooncycle Rose",
      "viName": "Chậu Nguyệt Quý",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1741_Furn_1601lvzhi_yuejipenzai_b.webp"
    },
    {
      "id": "potted-lily",
      "name": "Potted Lily",
      "viName": "Chậu Bách Hợp",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1742_Furn_1601lvzhi_baihepenzai_b.webp"
    },
    {
      "id": "potted-dahlia",
      "name": "Potted Dahlia",
      "viName": "Chậu Thược Dược Nhỏ",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1743_Furn_1601lvzhi_xiaolihuapenzai_b.webp"
    },
    {
      "id": "potted-stock",
      "name": "Potted Stock",
      "viName": "Chậu Violet",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1744_Furn_1601lvzhi_ziluolanpenzai_b.webp"
    },
    {
      "id": "potted-bellflower",
      "name": "Potted Bellflower",
      "viName": "Chậu Hoa Chuông",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1745_Furn_1601lvzhi_fenglingcaopenzai_b.webp"
    },
    {
      "id": "two-tone-potted-daisies",
      "name": "Two-Tone Potted Daisies",
      "viName": "Chậu Cúc Dại 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1746_Furn_1601lvzhi_shuangsechujupenzai_b.webp"
    },
    {
      "id": "two-tone-potted-lilies",
      "name": "Two-Tone Potted Lilies",
      "viName": "Chậu Bách Hợp 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1747_Furn_1601lvzhi_shuangsebaihepenzai_b.webp"
    },
    {
      "id": "two-tone-potted-mooncycle-roses",
      "name": "Two-Tone Potted Mooncycle Roses",
      "viName": "Chậu Nguyệt Quý 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1748_Furn_1601lvzhi_shuangseyuejipenzai_b.webp"
    },
    {
      "id": "two-tone-potted-dahlias",
      "name": "Two-Tone Potted Dahlias",
      "viName": "Chậu Thược Dược Nhỏ 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1749_Furn_1601lvzhi_shuangsexiaolihuapenzai_b.webp"
    },
    {
      "id": "two-tone-potted-stocks",
      "name": "Two-Tone Potted Stocks",
      "viName": "Chậu Violet 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1750_Furn_1601lvzhi_shuangseziluolanpenzai_b.webp"
    },
    {
      "id": "two-tone-potted-bellflowers",
      "name": "Two-Tone Potted Bellflowers",
      "viName": "Chậu Hoa Chuông 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1751_Furn_1601lvzhi_shuangsefenglingcaopenzai_b.webp"
    },
    {
      "id": "fragrant-flowerbox-1",
      "name": "Fragrant Flowerbox #1",
      "viName": "Bồn Hoa Thơm 1",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1752_Furn_302dabaijian_huaxianghuaxiangyihao_b.webp"
    },
    {
      "id": "fragrant-flowerbox-2",
      "name": "Fragrant Flowerbox #2",
      "viName": "Bồn Hoa Thơm 2",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1753_Furn_302dabaijian_huaxianghuaxiangerhao_b.webp"
    },
    {
      "id": "fragrant-flowerbox-3",
      "name": "Fragrant Flowerbox #3",
      "viName": "Bồn Hoa Thơm 3",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1754_Furn_302dabaijian_huaxianghuaxiangsanhao_b.webp"
    },
    {
      "id": "fragrant-flowerbox-4",
      "name": "Fragrant Flowerbox #4",
      "viName": "Bồn Hoa Thơm 4",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1755_Furn_302dabaijian_huaxianghuaxiangsihao_b.webp"
    },
    {
      "id": "jasmine-in-bloom-flooring",
      "name": "Jasmine in Bloom Flooring",
      "viName": "Sàn Hoa Nhài Chớm Nở",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1756_Furn_502dizhuan_qingzhiqianhuadizhuan_b.webp"
    },
    {
      "id": "grainharvester-s-golden-field-flooring",
      "name": "Grainharvester's Golden Field Flooring",
      "viName": "Sàn Gặt Lúa Mạch",
      "category": "fixtures",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1757_Furn_502dizhuan_shisuimaicaodiban_b.webp"
    },
    {
      "id": "harvestsong-green-bamboo-flooring",
      "name": "Harvestsong Green Bamboo Flooring",
      "viName": "Sàn Tre Điệu Mùa Bội Thu",
      "category": "fixtures",
      "setTheme": {
        "game": "Harvestsong",
        "value": "Harvestsong"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1758_Furn_502dizhuan_tingfengnianqingzhudiban_b.webp"
    },
    {
      "id": "fluorite-flooring",
      "name": "Fluorite Flooring",
      "viName": "Sàn Huỳnh Thạch",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1760_Furn_502dizhuan_banlanyingshidiban_b.webp"
    },
    {
      "id": "cloudherder-s-delek-flooring",
      "name": "Cloudherder's Delek Flooring",
      "viName": "Sàn Như Ý Mây Lững Lờ",
      "category": "fixtures",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1761_Furn_502dizhuan_muliuyunruyidiban_b.webp"
    },
    {
      "id": "cloudherder-s-tashi-wallpaper",
      "name": "Cloudherder's Tashi Wallpaper",
      "viName": "Giấy Dán Tường May Mắn Mây Lững Lờ",
      "category": "fixtures",
      "setTheme": {
        "game": "Cloudherder",
        "value": "Cloudherder"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1762_Furn_501qiangzhi_muliuyunjixiangqiangzhi_b.webp"
    },
    {
      "id": "blue-globe",
      "name": "Blue Globe",
      "viName": "Quả Cầu Hành Tinh Xanh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1764_Furn_302dabaijian_lansexingqiuyi_b.webp"
    },
    {
      "id": "pink-toolbox",
      "name": "Pink Toolbox",
      "viName": "Hộp Công Cụ Đỏ Hồng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1765_Furn_301xiaobaijian_fenhonggongjuxiang_b.webp"
    },
    {
      "id": "eco-tank",
      "name": "Eco-Tank",
      "viName": "Bể Sinh Thái",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1766_Furn_301xiaobaijian_shengtaigang_b.webp"
    },
    {
      "id": "rustic-wooden-divider",
      "name": "Rustic Wooden Divider",
      "viName": "Vách Ngăn Gỗ Điền Viên",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1767_Furn_503jiegou_tianyuanmugeban_b.webp"
    },
    {
      "id": "wooden-pegboard-divider",
      "name": "Wooden Pegboard Divider",
      "viName": "Vách Ngăn Gỗ Đục Lỗ",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1768_Furn_503jiegou_dongdongmugeban_b.webp"
    },
    {
      "id": "daisy-sideboard",
      "name": "Daisy Sideboard",
      "viName": "Tủ Ăn Cúc Trắng",
      "category": "basic",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1770_Furn_105guizi_xiaochujucangui_b.webp"
    },
    {
      "id": "daisy-grandfather-clock",
      "name": "Daisy Grandfather Clock",
      "viName": "Đồng Hồ Sàn Cúc Trắng",
      "category": "functional",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1771_Furn_202dianqi_xiaochujuluodizhong_b.webp"
    },
    {
      "id": "daisy-cushioned-chair",
      "name": "Daisy Cushioned Chair",
      "viName": "Ghế Đệm Hoa Cúc Trắng",
      "category": "basic",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1772_Furn_102zuoyi_xiaochujuhuadianyi_b.webp"
    },
    {
      "id": "daisy-teapot-set",
      "name": "Daisy Teapot Set",
      "viName": "Bộ Ấm Trà Cúc Trắng",
      "category": "decor",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1773_Furn_301xiaobaijian_xiaochujuchahuzu_b.webp"
    },
    {
      "id": "daisy-ceiling-lamp",
      "name": "Daisy Ceiling Lamp",
      "viName": "Đèn Trần Cúc Trắng",
      "category": "functional",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1774_Furn_402dinggua_xiaochujudingdeng_b.webp"
    },
    {
      "id": "daisy-privacy-screen",
      "name": "Daisy Privacy Screen",
      "viName": "Bình Phong Cúc Trắng",
      "category": "fixtures",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1775_Furn_302dabaijian_xiaochujupingfeng_b.webp"
    },
    {
      "id": "daisy-wall-light",
      "name": "Daisy Wall Light",
      "viName": "Đèn Tường Cúc Trắng",
      "category": "functional",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1776_Furn_401bigua_xiaochujubideng_b.webp"
    },
    {
      "id": "daisy-rug",
      "name": "Daisy Rug",
      "viName": "Thảm Cúc Trắng",
      "category": "decor",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1777_Furn_303ditan_xiaochujuditan_b.webp"
    },
    {
      "id": "daisy-wall-planter",
      "name": "Daisy Wall Planter",
      "viName": "Giá Hoa Treo Tường Cúc Trắng",
      "category": "basic",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1778_Furn_401bigua_xiaochujubiguahuajia_b.webp"
    },
    {
      "id": "daisy-flower-stand",
      "name": "Daisy Flower Stand",
      "viName": "Giá Hoa Sàn Cúc Trắng",
      "category": "basic",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1779_Furn_104jiazi_xiaochujuluodihuajia_b.webp"
    },
    {
      "id": "daisy-arched-window",
      "name": "Daisy Arched Window",
      "viName": "Cửa Sổ Vòm Cúc Trắng",
      "category": "fixtures",
      "setTheme": {
        "game": "Daisy",
        "value": "Daisy"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1780_Furn_504chuanghu_xiaochujuyuanhuchuang_b.webp"
    },
    {
      "id": "redcap-grove-wall-shelf",
      "name": "Redcap Grove Wall Shelf",
      "viName": "Kệ Treo Tường Rừng Ô Đỏ",
      "category": "basic",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1782_Furn_401bigua_hongsanzhisenbiguajia_b.webp"
    },
    {
      "id": "redcap-grove-cascading-fountain",
      "name": "Redcap Grove Cascading Fountain",
      "viName": "Đài Phun Nước Rừng Ô Đỏ",
      "category": "outdoor",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1783_Furn_302dabaijian_hongsanzhisenliushuichi_b.webp"
    },
    {
      "id": "redcap-grove-bookshelf",
      "name": "Redcap Grove Bookshelf",
      "viName": "Tủ Sách Rừng Ô Đỏ",
      "category": "basic",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1784_Furn_105guizi_hongsanzhisenshugui_b.webp"
    },
    {
      "id": "redcap-grove-floor-lamp",
      "name": "Redcap Grove Floor Lamp",
      "viName": "Đèn Sàn Rừng Ô Đỏ",
      "category": "functional",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1785_Furn_201zhaoming_hongsanzhisenluodideng_b.webp"
    },
    {
      "id": "redcap-grove-round-table",
      "name": "Redcap Grove Round Table",
      "viName": "Bàn Tròn Lớn Rừng Ô Đỏ",
      "category": "basic",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1786_Furn_103zhuozi_hongsanzhisendayuanzhuo_b.webp"
    },
    {
      "id": "redcap-grove-stool",
      "name": "Redcap Grove Stool",
      "viName": "Ghế Tròn Rừng Ô Đỏ",
      "category": "basic",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1787_Furn_102zuoyi_hongsanzhisenyuandeng_b.webp"
    },
    {
      "id": "redcap-grove-rug",
      "name": "Redcap Grove Rug",
      "viName": "Thảm Rừng Ô Đỏ",
      "category": "decor",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1788_Furn_303ditan_hongsanzhisenditan_b.webp"
    },
    {
      "id": "redcap-grove-kitchen-counter",
      "name": "Redcap Grove Kitchen Counter",
      "viName": "Quầy Bếp Rừng Ô Đỏ",
      "category": "basic",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1789_Furn_203chufang_hongsanzhisenchutai_b.webp"
    },
    {
      "id": "redcap-grove-display-stand",
      "name": "Redcap Grove Display Stand",
      "viName": "Kệ Trang Trí Rừng Ô Đỏ",
      "category": "basic",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1790_Furn_104jiazi_hongsanzhisenzhuangshijia_b.webp"
    },
    {
      "id": "redcap-grove-arched-window",
      "name": "Redcap Grove Arched Window",
      "viName": "Cửa Sổ Bán Nguyệt Rừng Ô Đỏ",
      "category": "fixtures",
      "setTheme": {
        "game": "Redcap Grove",
        "value": "Redcap Grove"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1791_Furn_504chuanghu_hongsanzhisenbanyuanchuang_b.webp"
    },
    {
      "id": "floral-patchwork-kitty",
      "name": "Floral Patchwork Kitty",
      "viName": "Mèo Vải Ghép Hoa Lá",
      "category": "decor",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1794_Furn_302dabaijian_huayepinbumaomaowo_b.webp"
    },
    {
      "id": "floral-patchwork-pillow-pile",
      "name": "Floral Patchwork Pillow Pile",
      "viName": "Đống Gối Ôm Vải Ghép Hoa Lá",
      "category": "decor",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1795_Furn_302dabaijian_huayepinbubaozhendui_b.webp"
    },
    {
      "id": "patchwork-puppy-plushie",
      "name": "Patchwork Puppy Plushie",
      "viName": "Chó Bông Vải Ghép",
      "category": "decor",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1796_Furn_302dabaijian_pinbugougouwanou_b.webp"
    },
    {
      "id": "floral-patchwork-wallpaper",
      "name": "Floral Patchwork Wallpaper",
      "viName": "Giấy Dán Tường Vải Ghép Hoa Lá",
      "category": "fixtures",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1797_Furn_501qiangzhi_huayepinbuqiangzhi_b.webp"
    },
    {
      "id": "floral-patchwork-cube-shelf",
      "name": "Floral Patchwork Cube Shelf",
      "viName": "Kệ Treo Tường Vải Ghép Hoa Lá",
      "category": "basic",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1798_Furn_401bigua_huayepinbubiguajia_b.webp"
    },
    {
      "id": "floral-patchwork-rug",
      "name": "Floral Patchwork Rug",
      "viName": "Thảm Vải Ghép Hoa Lá",
      "category": "decor",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1799_Furn_303ditan_huayepinbuditan_b.webp"
    },
    {
      "id": "floral-patchwork-kitty-pouf",
      "name": "Floral Patchwork Kitty Pouf",
      "viName": "Ghế Mèo Vải Ghép Hoa Lá",
      "category": "basic",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1800_Furn_102zuoyi_huayepinbumaomaodeng_b.webp"
    },
    {
      "id": "floral-patchwork-sofa",
      "name": "Floral Patchwork Sofa",
      "viName": "Sofa Vải Ghép Hoa Lá",
      "category": "basic",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1801_Furn_102zuoyi_huayepinbushafa_b.webp"
    },
    {
      "id": "floral-patchwork-flooring",
      "name": "Floral Patchwork Flooring",
      "viName": "Sàn Vải Ghép Hoa Lá",
      "category": "fixtures",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1802_Furn_502dizhuan_huayepinbudiban_b.webp"
    },
    {
      "id": "floral-patchwork-armchair",
      "name": "Floral Patchwork Armchair",
      "viName": "Ghế Sofa Vải Ghép Hoa Lá",
      "category": "basic",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1803_Furn_102zuoyi_huayepinbushafayi_b.webp"
    },
    {
      "id": "patchwork-plant-plushie",
      "name": "Patchwork Plant Plushie",
      "viName": "Đồ Chơi Cây Xanh Chắp Vá",
      "category": "decor",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1804_Furn_301xiaobaijian_pinbulvzhiwanju_b.webp"
    },
    {
      "id": "floral-patchwork-coffee-table",
      "name": "Floral Patchwork Coffee Table",
      "viName": "Bàn Trà Vải Ghép Hoa Lá",
      "category": "basic",
      "setTheme": {
        "game": "Floral Patchwork",
        "value": "Floral Patchwork"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1805_Furn_103zhuozi_huayepinbuchaji_b.webp"
    },
    {
      "id": "baridi-woven-wall-art",
      "name": "Baridi Woven Wall Art",
      "viName": "Treo Tường Đan Cỏ Láng",
      "category": "decor",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1806_Furn_401bigua_liangcaobianzhibigua_b.webp"
    },
    {
      "id": "baridi-loveseat",
      "name": "Baridi Loveseat",
      "viName": "Sofa Đôi Cỏ Láng",
      "category": "basic",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1807_Furn_102zuoyi_liangcaoshuangrenshafa_b.webp"
    },
    {
      "id": "baridi-macrame-mirror",
      "name": "Baridi Macrame Mirror",
      "viName": "Gương Treo Đan Cỏ Láng",
      "category": "decor",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1808_Furn_401bigua_liangcaobianzhiguajing_b.webp"
    },
    {
      "id": "baridi-credenza",
      "name": "Baridi Credenza",
      "viName": "Tủ Thấp Dài Cỏ Láng",
      "category": "basic",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1809_Furn_105guizi_liangcaochangaigui_b.webp"
    },
    {
      "id": "baridi-woven-armchair",
      "name": "Baridi Woven Armchair",
      "viName": "Sofa Đan Cỏ Láng",
      "category": "basic",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1810_Furn_102zuoyi_liangcaobianzhishafa_b.webp"
    },
    {
      "id": "baridi-woven-round-table",
      "name": "Baridi Woven Round Table",
      "viName": "Bàn Nhỏ Đan Cỏ Láng",
      "category": "basic",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1811_Furn_103zhuozi_liangcaobianzhiyuanji_b.webp"
    },
    {
      "id": "baridi-crochet-rug",
      "name": "Baridi Crochet Rug",
      "viName": "Thảm Đan Cỏ Láng",
      "category": "decor",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1812_Furn_303ditan_Iiangcaobianzhiditan_b.webp"
    },
    {
      "id": "baridi-shelf",
      "name": "Baridi Shelf",
      "viName": "Kệ Cỏ Láng",
      "category": "basic",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1813_Furn_104jiazi_liangcaozhiwujia_b.webp"
    },
    {
      "id": "baridi-woven-wall-panel",
      "name": "Baridi Woven Wall Panel",
      "viName": "Tường Đan Cỏ Láng",
      "category": "fixtures",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1814_Furn_501qiangzhi_liangcaobianzhiqiangban_b.webp"
    },
    {
      "id": "baridi-woven-flooring",
      "name": "Baridi Woven Flooring",
      "viName": "Sàn Đan Cỏ Láng",
      "category": "fixtures",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1815_Furn_502dizhuan_liangcaobianzhidiban_b.webp"
    },
    {
      "id": "small-eco-aquarium",
      "name": "Small Eco Aquarium",
      "viName": "Bể Cá Sinh Thái Nhỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1816_Furn_301xiaobaijian_xiaoxingshengtaiyugang_b.webp"
    },
    {
      "id": "medium-eco-aquarium",
      "name": "Medium Eco Aquarium",
      "viName": "Bể Cá Sinh Thái Vừa",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1817_Furn_302dabaijian_zhongxingshengtaiyugang_b.webp"
    },
    {
      "id": "large-eco-aquarium",
      "name": "Large Eco Aquarium",
      "viName": "Bể Cá Sinh Thái Lớn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1818_Furn_302dabaijian_daxingshengtaiyugang_b.webp"
    },
    {
      "id": "small-eco-terrarium",
      "name": "Small Eco Terrarium",
      "viName": "Bể Côn Trùng Sinh Thái Nhỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1819_Furn_301xiaobaijian_xiaoxingshengtaikunchonggang_b.webp"
    },
    {
      "id": "medium-eco-terrarium",
      "name": "Medium Eco Terrarium",
      "viName": "Bể Côn Trùng Sinh Thái Vừa",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1820_Furn_302dabaijian_zhongxingshengtaikunchonggang_b.webp"
    },
    {
      "id": "large-eco-terrarium",
      "name": "Large Eco Terrarium",
      "viName": "Bể Côn Trùng Sinh Thái Lớn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1821_Furn_302dabaijian_daxingshengtaikunchonggang_b.webp"
    },
    {
      "id": "small-tidepool-aquarium",
      "name": "Small Tidepool Aquarium",
      "viName": "Bể Sinh Thái Ven Biển Nhỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1822_Furn_301xiaobaijian_xiaoxingshengtaiganhaigang_b.webp"
    },
    {
      "id": "large-tidepool-aquarium",
      "name": "Large Tidepool Aquarium",
      "viName": "Bể Sinh Thái Ven Biển Lớn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1823_Furn_302dabaijian_daxingshengtaiganhaigang_b.webp"
    },
    {
      "id": "traffic-light",
      "name": "Traffic Light",
      "viName": "Đèn Cho Người Đi Bộ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1824_Furn_604shizheng_xingrenxinhaodeng_b.webp"
    },
    {
      "id": "green-street-fence",
      "name": "Green Street Fence",
      "viName": "Hàng Rào Dải Phân Cách Xanh Đậm",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1825_shenlvjiexinzhalan_00000000_b.webp"
    },
    {
      "id": "red-fire-hydrant",
      "name": "Red Fire Hydrant",
      "viName": "Trụ Cứu Hỏa Đỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1826_Furn_604shizheng_hongsexiaohuoshuan_b.webp"
    },
    {
      "id": "red-traffic-cone",
      "name": "Red Traffic Cone",
      "viName": "Rào Chắn Tam Giác Đỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1827_Furn_604shizheng_hongsesanjiaoluzhang_b.webp"
    },
    {
      "id": "red-vending-machine",
      "name": "Red Vending Machine",
      "viName": "Máy Bán Nước Tự Động Đỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1828_Furn_604shizheng_hongseyinliaoshouhuoji_b.webp"
    },
    {
      "id": "ev-charging-station",
      "name": "EV Charging Station",
      "viName": "Trạm Sạc Xe Điện",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1829_Furn_604shizheng_chongdianzhuang_b.webp"
    },
    {
      "id": "bus-shelter",
      "name": "Bus Shelter",
      "viName": "Trạm Chờ Xe Buýt",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1830_Furn_604shizheng_jiejiaohoucheting_b.webp"
    },
    {
      "id": "laneway-streetlamp",
      "name": "Laneway Streetlamp",
      "viName": "Đèn Sắt Ngõ Nhỏ",
      "category": "functional",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1831_Furn_201zhaoming_shenlvtieyijiexindeng_b.webp"
    },
    {
      "id": "laneway-iron-round-table",
      "name": "Laneway Iron Round Table",
      "viName": "Bàn Tròn Sắt Ngõ Nhỏ",
      "category": "basic",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1832_Furn_103zhuozi_shenlvtieyijiexinzhuo_b.webp"
    },
    {
      "id": "laneway-iron-chair",
      "name": "Laneway Iron Chair",
      "viName": "Ghế Sắt Ngõ Nhỏ",
      "category": "basic",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1833_Furn_102zuoyi_shenlvtieyijiexinyi_b.webp"
    },
    {
      "id": "white-wrought-iron-chair",
      "name": "White Wrought-Iron Chair",
      "viName": "Ghế Sắt Rèn Trắng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1834_Furn_102zuoyi_baisetieyijiexinyi_b.webp"
    },
    {
      "id": "green-street-patio-umbrella",
      "name": "Green Street Patio Umbrella",
      "viName": "Ô Che Đường Phố Lục",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1835_Furn_605shequ_lvsejiexinzheyangsan_b.webp"
    },
    {
      "id": "rustic-wooden-fence",
      "name": "Rustic Wooden Fence",
      "viName": "Hàng Rào Gỗ Đồng Hoang",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1836_yemuzhalan_00000000_b.webp"
    },
    {
      "id": "wildwood-bonfire",
      "name": "Wildwood Bonfire",
      "viName": "Đống Lửa Trại Rừng Hoang",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1837_Furn_605shequ_yemudagouhuo_b.webp"
    },
    {
      "id": "meadow-rest-tent",
      "name": "Meadow Rest Tent",
      "viName": "Lều Nghỉ Ngơi Đồng Cỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1838_Furn_601richang_yemuzhangpeng_b.webp"
    },
    {
      "id": "autumn-reed-thicket",
      "name": "Autumn Reed Thicket",
      "viName": "Bụi Lau Mùa Thu Vàng",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1839_Furn_603yuanlin_jinqiuluweicong_b.webp"
    },
    {
      "id": "grainharvester-s-silo",
      "name": "Grainharvester's Silo",
      "viName": "Nhà Kho Bội Thu Gặt Hái",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1840_Furn_603yuanlin_shisuifengshougucang_b.webp"
    },
    {
      "id": "grainharvester-s-wheat-bouquet",
      "name": "Grainharvester's Wheat Bouquet",
      "viName": "Bó Hoa Gặt Lúa Mạch",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1841_Furn_302dabaijian_shisuimaicaohuashu_b.webp"
    },
    {
      "id": "harvest-basket",
      "name": "Harvest Basket",
      "viName": "Giỏ Rau Củ Thu Hoạch",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1842_Furn_302dabaijian_fengshoushucailan_b.webp"
    },
    {
      "id": "harvest-cart",
      "name": "Harvest Cart",
      "viName": "Xe Đẩy Thu Hoạch",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1843_Furn_605shequ_fengshouzuowubanche_b.webp"
    },
    {
      "id": "harvest-produce-pile",
      "name": "Harvest Produce Pile",
      "viName": "Đống Rau Quả Thu Hoạch",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1844_Furn_302dabaijian_fengshoushuguodui_b.webp"
    },
    {
      "id": "grainharvester-s-golden-stalk-fence",
      "name": "Grainharvester's Golden Stalk Fence",
      "viName": "Hàng Rào Gặt Lúa Mạch",
      "category": "outdoor",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1845_shisuimaicaoweilan_00000000_b.webp"
    },
    {
      "id": "sandstone-fence",
      "name": "Sandstone Fence",
      "viName": "Hàng Rào Gạch Đá Cát Vàng",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1846_huangshazhuanshilan_00000000_b.webp"
    },
    {
      "id": "hedge-fence",
      "name": "Hedge Fence",
      "viName": "Hàng Rào Bụi Cây",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1847_guanmuweilan_00000000_b.webp"
    },
    {
      "id": "giant-crop-fair-statue",
      "name": "Giant Crop Fair Statue",
      "viName": "Tượng Hội Chợ Nông Sản Khổng Lồ",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1848_Furn_302dabaijian_juxingzuowuzhandiaoxiang_b.webp"
    },
    {
      "id": "mutated-crop-fair-statue",
      "name": "Mutated Crop Fair Statue",
      "viName": "Tượng Hội Chợ Nông Sản Đột Biến",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1849_Furn_302dabaijian_yixingzuowuzhandiaoxiang_b.webp"
    },
    {
      "id": "bizarre-crop-fair-statue",
      "name": "Bizarre Crop Fair Statue",
      "viName": "Tượng Hội Chợ Nông Sản Kỳ Lạ",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1850_Furn_302dabaijian_qitezuowuzhandiaoxiang_b.webp"
    },
    {
      "id": "food-fair-sign",
      "name": "Food Fair Sign",
      "viName": "Bảng Hiệu Triển Lãm Ẩm Thực",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1851_Furn_302dabaijian_meishizhanzhaopai_b.webp"
    },
    {
      "id": "food-stall",
      "name": "Food Stall",
      "viName": "Gian Hàng Ẩm Thực",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1852_Furn_605shequ_meishizhantai_b.webp"
    },
    {
      "id": "food-fair-cart",
      "name": "Food Fair Cart",
      "viName": "Xe Đẩy Triển Lãm Ẩm Thực",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1853_Furn_605shequ_meishizhantuiche_b.webp"
    },
    {
      "id": "sunflower-brick-fireplace",
      "name": "Sunflower Brick Fireplace",
      "viName": "Lò Sưởi Gạch Hoa Hướng Dương",
      "category": "functional",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1854_Furn_302dabaijian_xiangrikuizhuanhuolu_b.webp"
    },
    {
      "id": "sunflower-woven-hanging-chair",
      "name": "Sunflower Woven Hanging Chair",
      "viName": "Ghế Treo Đan Hoa Hướng Dương",
      "category": "basic",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1855_Furn_102zuoyi_xiangrikuibianzhidiaoyi_b.webp"
    },
    {
      "id": "sunflower-patio-umbrella",
      "name": "Sunflower Patio Umbrella",
      "viName": "Ô Hoa Hướng Dương",
      "category": "decor",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1856_Furn_302dabaijian_xiangrikuizheyangsan_b.webp"
    },
    {
      "id": "sunflower-two-handled-ceramic-vase",
      "name": "Sunflower Two-Handled Ceramic Vase",
      "viName": "Bình Gốm Hai Tai Hoa Hướng Dương",
      "category": "decor",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1857_Furn_302dabaijian_xiangrikuishuangertaoguan_b.webp"
    },
    {
      "id": "sunflower-fountain",
      "name": "Sunflower Fountain",
      "viName": "Đài Phun Nước Hoa Hướng Dương",
      "category": "outdoor",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1858_Furn_302dabaijian_xiangrikuiliushuichi_b.webp"
    },
    {
      "id": "sunflower-streetlamp",
      "name": "Sunflower Streetlamp",
      "viName": "Đèn Đường Hoa Hướng Dương",
      "category": "functional",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1859_Furn_201zhaoming_xiangrikuiludeng_b.webp"
    },
    {
      "id": "sunflower-garden-arbor",
      "name": "Sunflower Garden Arbor",
      "viName": "Cổng Vòm Hoa Hướng Dương",
      "category": "outdoor",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1860_Furn_302dabaijian_xiangrikuigongmen_b.webp"
    },
    {
      "id": "fluffy-clouds-plushie",
      "name": "Fluffy Clouds Plushie",
      "viName": "Gấu Bông Mây Bồng",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1861_Furn_302dabaijian_maorongtiankongwanou_b.webp"
    },
    {
      "id": "fluffy-clouds-kitty-pouf",
      "name": "Fluffy Clouds Kitty Pouf",
      "viName": "Ghế Mèo Mây Bồng",
      "category": "basic",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1862_Furn_102zuoyi_maorongtiankongmaomaodeng_b.webp"
    },
    {
      "id": "fluffy-clouds-sofa",
      "name": "Fluffy Clouds Sofa",
      "viName": "Sofa Mây Bồng",
      "category": "basic",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1863_Furn_102zuoyi_maorongtiankongshafa_b.webp"
    },
    {
      "id": "fluffy-clouds-wall-shelf",
      "name": "Fluffy Clouds Wall Shelf",
      "viName": "Kệ Treo Tường Mây Bồng",
      "category": "basic",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1864_Furn_401bigua_maorongtiankongbiguajia_b.webp"
    },
    {
      "id": "fluffy-clouds-rug",
      "name": "Fluffy Clouds Rug",
      "viName": "Thảm Mây Bồng",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1865_Furn_303ditan_maorongtiankongditan_b.webp"
    },
    {
      "id": "fluffy-clouds-pillow-pile",
      "name": "Fluffy Clouds Pillow Pile",
      "viName": "Đống Gối Ôm Mây Bồng",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1866_Furn_302dabaijian_maorongtiankongbaozhendui_b.webp"
    },
    {
      "id": "fluffy-clouds-coffee-table",
      "name": "Fluffy Clouds Coffee Table",
      "viName": "Bàn Trà Mây Bồng",
      "category": "basic",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1867_Furn_103zhuozi_maorongtiankongchaji_b.webp"
    },
    {
      "id": "fluffy-clouds-wallpaper",
      "name": "Fluffy Clouds Wallpaper",
      "viName": "Giấy Dán Tường Mây Bồng",
      "category": "fixtures",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1868_Fum_501qiangzhi_maorongtiankongbizhi_b.webp"
    },
    {
      "id": "fluffy-clouds-flooring",
      "name": "Fluffy Clouds Flooring",
      "viName": "Sàn Mây Bồng",
      "category": "fixtures",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1869_Furn_502dizhuan_maorongtiankongdiban_b.webp"
    },
    {
      "id": "emerald-garden-arch",
      "name": "Emerald Garden Arch",
      "viName": "Cổng Vòm Vườn Xanh",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1879_Furn_603yuanlin_lvyehuayuangongmen_b.webp"
    },
    {
      "id": "emerald-garden-gazebo",
      "name": "Emerald Garden Gazebo",
      "viName": "Đình Vườn Xanh",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1880_Furn_603yuanlin_Ivyehuayuanting_b.webp"
    },
    {
      "id": "darkwood-pegboard-divider",
      "name": "Darkwood Pegboard Divider",
      "viName": "Vách Ngăn Bảng Treo Gỗ Sẫm",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1881_Furn_503jiegou_dongdongshenmugeban_b.webp"
    },
    {
      "id": "lightwood-pegboard-divider",
      "name": "Lightwood Pegboard Divider",
      "viName": "Vách Ngăn Bảng Treo Gỗ Nhạt",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1882_Furn_503jiegou_dongdongqianmugeban_b.webp"
    },
    {
      "id": "bluewood-pegboard-divider",
      "name": "Bluewood Pegboard Divider",
      "viName": "Vách Ngăn Bảng Treo Gỗ Lam",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1883_Furn_503jiegou_dongdonglanmugeban_b.webp"
    },
    {
      "id": "music-tile-do",
      "name": "Music Tile: Do",
      "viName": "Gạch Sàn Nhạc: Đô",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1888_Furn_206yule_yinyuedizhuando_b.webp"
    },
    {
      "id": "music-tile-re",
      "name": "Music Tile: Re",
      "viName": "Gạch Sàn Nhạc: Rê",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1889_Furn_206yule_yinyuedizhuanlai_b.webp"
    },
    {
      "id": "music-tile-mi",
      "name": "Music Tile: Mi",
      "viName": "Gạch Sàn Nhạc: Mi",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1890_Furn_206yule_yinyuedizhuanmi_b.webp"
    },
    {
      "id": "music-tile-fa",
      "name": "Music Tile: Fa",
      "viName": "Gạch Sàn Nhạc: Fa",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1891_Furn_206yule_yinyuedizhuanfa_b.webp"
    },
    {
      "id": "music-tile-so",
      "name": "Music Tile: So",
      "viName": "Gạch Sàn Nhạc: Sol",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1892_Furn_206yule_yinyuedizhuansuo_b.webp"
    },
    {
      "id": "music-tile-la",
      "name": "Music Tile: La",
      "viName": "Gạch Sàn Nhạc: La",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1893_Furn_206yule_yinyuedizhuanla_b.webp"
    },
    {
      "id": "music-tile-ti",
      "name": "Music Tile: Ti",
      "viName": "Gạch Sàn Nhạc: Si",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1894_Furn_206yule_yinyuedizhuanxi_b.webp"
    },
    {
      "id": "music-tile-do-high",
      "name": "Music Tile: Do (High)",
      "viName": "Gạch Sàn Nhạc: Đô Cao",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1895_Furn_206yule_yinyuedizhuangaoyinduo_b.webp"
    },
    {
      "id": "jolly-dice",
      "name": "Jolly Dice",
      "viName": "Xúc Xắc Vui Nhộn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1896_Furn_1701yule_youxitouzi_b.webp"
    },
    {
      "id": "jolly-game-piece-no-1",
      "name": "Jolly Game Piece No. 1",
      "viName": "Quân Cờ Vui Nhộn Số 1",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1904_Furn_206yule_mengyouqijing1haoqi_b.webp"
    },
    {
      "id": "jolly-game-piece-no-2",
      "name": "Jolly Game Piece No. 2",
      "viName": "Quân Cờ Vui Nhộn Số 2",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1905_Furn_206yule_mengyouqijing2haoqi_b.webp"
    },
    {
      "id": "jolly-game-piece-no-3",
      "name": "Jolly Game Piece No. 3",
      "viName": "Quân Cờ Vui Nhộn Số 3",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1906_Furn_206yule_mengyouqijing3haoqi_b.webp"
    },
    {
      "id": "jolly-game-piece-no-4",
      "name": "Jolly Game Piece No. 4",
      "viName": "Quân Cờ Vui Nhộn Số 4",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1907_Furn_206yule_mengyouqijing4haoqi_b.webp"
    },
    {
      "id": "hexia-blossom-rug",
      "name": "Hexia Blossom Rug",
      "viName": "Thảm Hoa Hexia Rực Rỡ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1909_Furn_303ditan_hexiacaiweiditan_b.webp"
    },
    {
      "id": "hexia-meadow-rug",
      "name": "Hexia Meadow Rug",
      "viName": "Thảm Hương Đồng Hexia",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1910_Furn_303ditan_hexiafangcaoditan_b.webp"
    },
    {
      "id": "taffeh-wildbloom-rug",
      "name": "Taffeh Wildbloom Rug",
      "viName": "Thảm Lửa Hoang Taffeh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1911_Furn_303ditan_tafachiyeditan_b.webp"
    },
    {
      "id": "taffeh-fullbloom-rug",
      "name": "Taffeh Fullbloom Rug",
      "viName": "Thảm Hoa Taffeh Nở Rộ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1912_Furn_303ditan_tafafanyingditan_b.webp"
    },
    {
      "id": "rustic-darkwood-divider",
      "name": "Rustic Darkwood Divider",
      "viName": "Vách Gỗ Đậm Điền Viên",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1913_Furn_503jiegou_tianyuanshenmugeban_b.webp"
    },
    {
      "id": "rustic-lightwood-divider",
      "name": "Rustic Lightwood Divider",
      "viName": "Vách Gỗ Sáng Điền Viên",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1914_Furn_503jiegou_tianyuanqianmugeban_b.webp"
    },
    {
      "id": "rustic-bluewood-divider",
      "name": "Rustic Bluewood Divider",
      "viName": "Vách Gỗ Xanh Điền Viên",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1915_Furn_503jiegou_tianyuanlanmugeban_b.webp"
    },
    {
      "id": "baridi-woven-side-table",
      "name": "Baridi Woven Side Table",
      "viName": "Bàn Phụ Đan Cỏ Láng",
      "category": "basic",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1916_Furn_302dabaijian_liangcaobianzhishougu_b.webp"
    },
    {
      "id": "baridi-woven-lamp",
      "name": "Baridi Woven Lamp",
      "viName": "Chao Đèn Đan Cỏ Láng",
      "category": "functional",
      "setTheme": {
        "game": "Baridi",
        "value": "Baridi"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1917_Furn_201zhaoming_liangcaobianzhizhaodeng_b.webp"
    },
    {
      "id": "sunflower-well",
      "name": "Sunflower Well",
      "viName": "Giếng Nước Hoa Hướng Dương",
      "category": "outdoor",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1918_Furn_302dabaijian_xiangrikuishuijing_b.webp"
    },
    {
      "id": "sunflower-coffee-table",
      "name": "Sunflower Coffee Table",
      "viName": "Bàn Trà Hoa Hướng Dương",
      "category": "basic",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1919_Furn_103zhuozi_xiangrikuichaji_b.webp"
    },
    {
      "id": "sunflower-mosaic-pool",
      "name": "Sunflower Mosaic Pool",
      "viName": "Hồ Gạch Hoa Hướng Dương",
      "category": "outdoor",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1920_Furn_601richang_xiangrikuizhuanshuichi_b.webp"
    },
    {
      "id": "sunflower-lounger",
      "name": "Sunflower Lounger",
      "viName": "Ghế Nằm Hoa Hướng Dương",
      "category": "basic",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1921_Furn_102zuoyi_xiangrikuitangyi_b.webp"
    },
    {
      "id": "sunflower-ceramic-vase",
      "name": "Sunflower Ceramic Vase",
      "viName": "Bình Gốm Vẽ Màu Hoa Hướng Dương",
      "category": "decor",
      "setTheme": {
        "game": "Sunflower",
        "value": "Sunflower"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1922_Furn_302dabaijian_xiangrikuicaihuitaoguan_b.webp"
    },
    {
      "id": "potted-sunflower",
      "name": "Potted Sunflower",
      "viName": "Chậu Hoa Hướng Dương",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1923_Furn_1601lvzhi_xiangrikuipenzai_b.webp"
    },
    {
      "id": "potted-king-protea",
      "name": "Potted King Protea",
      "viName": "Chậu Thảo Đường Hoàng Đế",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1924_Furn_1601lvzhi_diwanghuapenzai_b.webp"
    },
    {
      "id": "potted-amaryllis",
      "name": "Potted Amaryllis",
      "viName": "Chậu Huệ Tây",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1925_Furn_301xiaobaijian_zhudinghongpenzai_b.webp"
    },
    {
      "id": "two-tone-potted-sunflowers",
      "name": "Two-Tone Potted Sunflowers",
      "viName": "Chậu Hoa Hướng Dương 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1926_Furn_1601lvzhi_shuangsexiangrikuipenzai_b.webp"
    },
    {
      "id": "two-tone-potted-king-proteas",
      "name": "Two-Tone Potted King Proteas",
      "viName": "Chậu Thảo Đường Hoàng Đế 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1927_Furn_1601lvzhi_shuangsediwanghuapenzai_b.webp"
    },
    {
      "id": "two-tone-potted-amaryllises",
      "name": "Two-Tone Potted Amaryllises",
      "viName": "Chậu Huệ Tây 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1928_Furn_1601lvzhi_shuangsezhudinghongpenzai_b.webp"
    },
    {
      "id": "photo-fish-and-talisman",
      "name": "Photo: Fish and Talisman",
      "viName": "Ảnh Cá Và Bùa Hộ Mệnh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1929_Furn_401bigua_yuyuhushenfuxiangpian_b.webp"
    },
    {
      "id": "photo-crab-s-revenge",
      "name": "Photo: Crab's Revenge",
      "viName": "Ảnh Nhật Ký Trả Thù Của Cua",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1930_Furn_401bigua_pangxiefuchoujixiangpian_b.webp"
    },
    {
      "id": "photo-fruitful-clouds",
      "name": "Photo: Fruitful Clouds",
      "viName": "Ảnh Mây Mùa Trĩu Quả",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1931_Furn_401bigua_shuoguoyunyunxiangpian_b.webp"
    },
    {
      "id": "whimsical-wall-lamp",
      "name": "Whimsical Wall Lamp",
      "viName": "Đèn Tường Tuổi Thơ",
      "category": "functional",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1932_Furn_201zhaoming_maorongouqibideng_b.webp"
    },
    {
      "id": "cuddly-nook-tufted-wall-art",
      "name": "Cuddly Nook Tufted Wall Art",
      "viName": "Tranh Thêu Góc Ấm Êm",
      "category": "decor",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1934_Furn_401bigua_maorongouqicaironghua_b.webp"
    },
    {
      "id": "cuddly-nook-plushie-stand",
      "name": "Cuddly Nook Plushie Stand",
      "viName": "Giá Thú Bông Góc Ấm Êm",
      "category": "decor",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1935_Furn_302dabaijian_maorongouqiwanoutai_b.webp"
    },
    {
      "id": "cuddly-nook-plushie-basket",
      "name": "Cuddly Nook Plushie Basket",
      "viName": "Giỏ Thú Bông Góc Ấm Êm",
      "category": "decor",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1936_Furn_302dabaijian_maorongouqiwanoukuang_b.webp"
    },
    {
      "id": "whimsical-plush-stool",
      "name": "Whimsical Plush Stool",
      "viName": "Ghế Gấu Bông Trẻ Thơ",
      "category": "basic",
      "setTheme": {
        "game": "Fluffy Clouds",
        "value": "Fluffy Clouds"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1937_Furn_102zuoyi_maorongouqiwanoudeng_b.webp"
    },
    {
      "id": "cuddly-nook-stuffing-machine",
      "name": "Cuddly Nook Stuffing Machine",
      "viName": "Máy Nhồi Thú Bông Góc Ấm Êm",
      "category": "functional",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1939_Furn_302dabaijian_maorongouqichongrongji_b.webp"
    },
    {
      "id": "cuddly-nook-sewing-machine",
      "name": "Cuddly Nook Sewing Machine",
      "viName": "Máy May Góc Ấm Êm",
      "category": "functional",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1940_Furn_302dabaijian_maorongouqifengrenji_b.webp"
    },
    {
      "id": "cuddly-nook-camper",
      "name": "Cuddly Nook Camper",
      "viName": "Xe Du Lịch Góc Ấm Êm",
      "category": "decor",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1941_Furn_302dabaijian_maorongouqilvxingche_b.webp"
    },
    {
      "id": "cuddly-nook-wallpaper",
      "name": "Cuddly Nook Wallpaper",
      "viName": "Giấy Dán Tường Góc Ấm Êm",
      "category": "fixtures",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1942_Furn_501qiangzhi_maorongouqiqiangzhi_b.webp"
    },
    {
      "id": "cuddly-nook-flooring",
      "name": "Cuddly Nook Flooring",
      "viName": "Sàn Góc Ấm Êm",
      "category": "fixtures",
      "setTheme": {
        "game": "Cuddly Nook",
        "value": "Cuddly Nook"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1943_Furn_502dizhuan_maorongouqidizhuan_b.webp"
    },
    {
      "id": "laneway-iron-lantern",
      "name": "Laneway Iron Lantern",
      "viName": "Đèn Sàn Sắt Ngõ Nhỏ",
      "category": "functional",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1944_Furn_201zhaoming_jiexiangtieyidideng_b.webp"
    },
    {
      "id": "laneway-iron-bench",
      "name": "Laneway Iron Bench",
      "viName": "Ghế Băng Sắt Ngõ Nhỏ",
      "category": "basic",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1945_Furn_102zuoyi_jiexiangtieyichangyi_b.webp"
    },
    {
      "id": "laneway-green-bird-bath",
      "name": "Laneway Green Bird Bath",
      "viName": "Hồ Xanh Rừng Ngõ Nhỏ",
      "category": "outdoor",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1946_Furn_604shizheng_jiexiangshenlvshuichi_b.webp"
    },
    {
      "id": "laneway-green-postbox",
      "name": "Laneway Green Postbox",
      "viName": "Hộp Thư Xanh Rừng Ngõ Nhỏ",
      "category": "decor",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1947_Furn_604shizheng_jiexiangshenlvyoutong_b.webp"
    },
    {
      "id": "laneway-iron-trash-can",
      "name": "Laneway Iron Trash Can",
      "viName": "Thùng Rác Sắt Ngõ Nhỏ",
      "category": "decor",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1948_Furn_604shizheng_jiexiangtielajitong_b.webp"
    },
    {
      "id": "laneway-chain-barrier",
      "name": "Laneway Chain Barrier",
      "viName": "Hàng Rào Ngõ Nhỏ",
      "category": "outdoor",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1949_jiexiangzhalan_00000000_b.webp"
    },
    {
      "id": "laneway-signpost",
      "name": "Laneway Signpost",
      "viName": "Bảng Chỉ Dẫn Ngõ Nhỏ",
      "category": "decor",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1950_Furn_604shizheng_jiexiangzhishipai_b.webp"
    },
    {
      "id": "laneway-pedestal-planter",
      "name": "Laneway Pedestal Planter",
      "viName": "Chậu Hoa Hình Trụ Ngõ Nhỏ",
      "category": "greenery",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1951_Furn_604shizheng_jiexiangzhuxinghuapen_b.webp"
    },
    {
      "id": "laneway-iron-fence",
      "name": "Laneway Iron Fence",
      "viName": "Lan Can Sắt Ngõ Nhỏ",
      "category": "outdoor",
      "setTheme": {
        "game": "Laneway",
        "value": "Laneway"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1952_jiexiangtieyilangan_00000000_b.webp"
    },
    {
      "id": "stone-garden-table",
      "name": "Stone Garden Table",
      "viName": "Bàn Đá Thường Vườn Đá",
      "category": "basic",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1953_Furn_103zhuozi_shiyuanputongshizhuo_b.webp"
    },
    {
      "id": "stone-garden-stool",
      "name": "Stone Garden Stool",
      "viName": "Ghế Đá Thường Vườn Đá",
      "category": "basic",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1954_Furn_102zuoyi_shiyuanputongshideng_b.webp"
    },
    {
      "id": "stone-garden-rockery",
      "name": "Stone Garden Rockery",
      "viName": "Hòn Non Bộ Vườn Đá",
      "category": "outdoor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1955_Furn_603yuanlin_shiyuanjiashan_b.webp"
    },
    {
      "id": "stone-garden-bench",
      "name": "Stone Garden Bench",
      "viName": "Ghế Dài Đôi Vườn Đá",
      "category": "basic",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1956_Furn_102zuoyi_shiyuanshuangrenchangdeng_b.webp"
    },
    {
      "id": "stone-garden-square-gate-wall",
      "name": "Stone Garden Square Gate Wall",
      "viName": "Tường Cửa Vuông Vườn Đá",
      "category": "outdoor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1957_Furn_602outdjiegou_shiyuanfangmenqiang_b.webp"
    },
    {
      "id": "stone-garden-balustrade",
      "name": "Stone Garden Balustrade",
      "viName": "Lan Can Thấp Vườn Đá",
      "category": "outdoor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1958_shiyuanailangan_00000000_b.webp"
    },
    {
      "id": "stone-garden-pagoda-lantern",
      "name": "Stone Garden Pagoda Lantern",
      "viName": "Đèn Sàn Vườn Đá",
      "category": "functional",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1960_Furn_201zhaoming_shiyuandideng_b.webp"
    },
    {
      "id": "stone-garden-pond",
      "name": "Stone Garden Pond",
      "viName": "Hồ Tĩnh Vườn Đá",
      "category": "outdoor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1961_Furn_302dabaijian_shiyuanjingshuichi_b.webp"
    },
    {
      "id": "stone-garden-key-pattern-paving",
      "name": "Stone Garden Key Pattern Paving",
      "viName": "Sàn Kiểu Chữ Hồi Vườn Đá",
      "category": "decor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1962_Furn_303ditan_shiyuanhuiwenpudi_b.webp"
    },
    {
      "id": "stone-garden-mossy-rock",
      "name": "Stone Garden Mossy Rock",
      "viName": "Đá Rêu Xanh Vườn Đá",
      "category": "outdoor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1963_Furn_302dabaijian_shiyuanqingtaishi_b.webp"
    },
    {
      "id": "stone-garden-go-board-set",
      "name": "Stone Garden Go Board Set",
      "viName": "Bộ Bàn Cờ Vườn Đá",
      "category": "decor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1964_Furn_301xiaobaijian_shiyuanqipanzu_b.webp"
    },
    {
      "id": "nelumbra-sofa",
      "name": "Nelumbra Sofa",
      "viName": "Sofa Dài Bóng Sen Mờ",
      "category": "basic",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1965_Furn_102zuoyi_caihechangshafa_b.webp"
    },
    {
      "id": "nelumbra-scroll-stand",
      "name": "Nelumbra Scroll Stand",
      "viName": "Giá Tranh Bóng Sen Mờ",
      "category": "basic",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1966_Furn_302dabaijian_caiheguahuajia_b.webp"
    },
    {
      "id": "nelumbra-shelf",
      "name": "Nelumbra Shelf",
      "viName": "Kệ Bóng Sen Mờ",
      "category": "basic",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1967_Furn_104jiazi_caihezhiwujia_b.webp"
    },
    {
      "id": "nelumbra-round-table",
      "name": "Nelumbra Round Table",
      "viName": "Bàn Tròn Bóng Sen Mờ",
      "category": "basic",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1968_Furn_103zhuozi_caiheyuanzhuo_b.webp"
    },
    {
      "id": "nelumbra-bench",
      "name": "Nelumbra Bench",
      "viName": "Ghế Dài Bóng Sen Mờ",
      "category": "basic",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1969_Furn_102zuoyi_caihechangdeng_b.webp"
    },
    {
      "id": "nelumbra-tea-table",
      "name": "Nelumbra Tea Table",
      "viName": "Bàn Trà Bóng Sen Mờ",
      "category": "basic",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1970_Furn_103zhuozi_caihechaji_b.webp"
    },
    {
      "id": "nelumbra-screen",
      "name": "Nelumbra Screen",
      "viName": "Bình Phong Bóng Sen Mờ",
      "category": "fixtures",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1971_Furn_302dabaijian_caihepingfeng_b.webp"
    },
    {
      "id": "nelumbra-rug",
      "name": "Nelumbra Rug",
      "viName": "Thảm Bóng Sen Mờ",
      "category": "decor",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1972_Furn_302dabaijian_caiheditan_b.webp"
    },
    {
      "id": "nelumbra-floor-lamp",
      "name": "Nelumbra Floor Lamp",
      "viName": "Đèn Sàn Bóng Sen Mờ",
      "category": "functional",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1973_Furn_201zhaoming_caihedideng_b.webp"
    },
    {
      "id": "nelumbra-octagonal-lattice-window",
      "name": "Nelumbra Octagonal Lattice Window",
      "viName": "Cửa Sổ Bát Giác Bóng Sen Mờ",
      "category": "fixtures",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1974_Furn_504chuanghu_caihebajiaohuachuang_b.webp"
    },
    {
      "id": "nelumbra-wallpaper",
      "name": "Nelumbra Wallpaper",
      "viName": "Giấy Dán Tường Bóng Sen Mờ",
      "category": "fixtures",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1975_Furn_501qiangzhi_caiheqiangzhi_b.webp"
    },
    {
      "id": "nelumbra-flooring",
      "name": "Nelumbra Flooring",
      "viName": "Sàn Bóng Sen Mờ",
      "category": "fixtures",
      "setTheme": {
        "game": "Nelumbra",
        "value": "Nelumbra"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1976_Furn_502dizhuan_caihediban_b.webp"
    },
    {
      "id": "fish-shaped-punching-bag",
      "name": "Fish-Shaped Punching Bag",
      "viName": "Bao Cát Hình Cá",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1977_Furn_206yule_yuxingshabao_b.webp"
    },
    {
      "id": "bazaar-cottage-decoration",
      "name": "Bazaar Cottage Decoration",
      "viName": "Trang Trí Nhà Nhỏ Chợ Phiên",
      "category": "decor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1981_Furn_301xiaobaijian_xingkongjiexiaowuzhuangshi_b.webp"
    },
    {
      "id": "bazaar-coffee-machine",
      "name": "Bazaar Coffee Machine",
      "viName": "Máy Pha Cà Phê Chợ Phiên",
      "category": "functional",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1982_Furn_301xiaobaijian_xingkongjiekafeiji_b.webp"
    },
    {
      "id": "bazaar-castle-decoration",
      "name": "Bazaar Castle Decoration",
      "viName": "Trang Trí Lâu Đài Chợ Phiên",
      "category": "outdoor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1983_Furn_605shequ_xingkongjiechengbaogongmen_b.webp"
    },
    {
      "id": "bazaar-note-railing",
      "name": "Bazaar Note Railing",
      "viName": "Lan Can Nốt Nhạc Chợ Phiên",
      "category": "outdoor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1984_xingkongjieyinfulangan_00000000_b.webp"
    },
    {
      "id": "bazaar-tent-floor-lamp",
      "name": "Bazaar Tent Floor Lamp",
      "viName": "Đèn Lều Chợ Phiên",
      "category": "functional",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1985_Furn_201zhaoming_xingkongjiezhangpengdideng_b.webp"
    },
    {
      "id": "bazaar-chair",
      "name": "Bazaar Chair",
      "viName": "Ghế Đơn Chợ Phiên",
      "category": "basic",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1986_Furn_102zuoyi_xingkongjiedanrenyi_b.webp"
    },
    {
      "id": "bazaar-stall",
      "name": "Bazaar Stall",
      "viName": "Gian Trưng Bày Chợ Phiên",
      "category": "basic",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1987_Furn_605shequ_xingkongjiezhantai_b.webp"
    },
    {
      "id": "bazaar-popcorn-maker",
      "name": "Bazaar Popcorn Maker",
      "viName": "Máy Bắp Rang Chợ Phiên",
      "category": "decor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1988_Furn_605shequ_xingkongjiebaomihuaji_b.webp"
    },
    {
      "id": "bazaar-stage",
      "name": "Bazaar Stage",
      "viName": "Sân Khấu Chợ Phiên",
      "category": "decor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1989_Furn_605shequ_xingkongjiewutai_b.webp"
    },
    {
      "id": "bazaar-melody-post",
      "name": "Bazaar Melody Post",
      "viName": "Trụ Nhạc Chợ Phiên",
      "category": "decor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1990_Furn_605shegu_xingkongjieyinfuzhu_b.webp"
    },
    {
      "id": "bazaar-wind-chime",
      "name": "Bazaar Wind Chime",
      "viName": "Chuông Gió Chợ Phiên",
      "category": "decor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1991_Furn_402dinggua_xingkongjiefengling_b.webp"
    },
    {
      "id": "bazaar-magic-plushie",
      "name": "Bazaar Magic Plushie",
      "viName": "Gấu Bông Ảo Thuật Chợ Phiên",
      "category": "decor",
      "setTheme": {
        "game": "Bazaar",
        "value": "Bazaar"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1992_Furn_301xiaobaijian_xingkongjiemoshuwanou_b.webp"
    },
    {
      "id": "epistolarian-s-desk-set",
      "name": "Epistolarian's Desk Set",
      "viName": "Bộ Bàn Ghế Tâm Sự",
      "category": "other",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1993_Furn_799qita_jinianguizhuoyizu_b.webp"
    },
    {
      "id": "slate-brick-wall",
      "name": "Slate Brick Wall",
      "viName": "Gạch Tường Xám",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1994_Furn_501qiangzhi_huiseqiangzhuan_b.webp"
    },
    {
      "id": "toasty-wallpaper",
      "name": "Toasty Wallpaper",
      "viName": "Giấy Dán Tường Yên Ả",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1995_Furn_501qiangzhi_nuanyiqiangzhi_b.webp"
    },
    {
      "id": "pink-spring-wallpaper",
      "name": "Pink Spring Wallpaper",
      "viName": "Giấy Dán Tường Ngày Xuân",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1996_Furn_501qiangzhi_chunriqiangzhi_b.webp"
    },
    {
      "id": "amethyst-wallpaper",
      "name": "Amethyst Wallpaper",
      "viName": "Giấy Dán Tường Tử Tinh",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1997_Furn_501qiangzhi_zijingqiangzhi_b.webp"
    },
    {
      "id": "slate-brick-flooring",
      "name": "Slate Brick Flooring",
      "viName": "Sàn Gạch Xám",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1998_Furn_502dizhuan_huizhuandiban_b.webp"
    },
    {
      "id": "toasty-flooring",
      "name": "Toasty Flooring",
      "viName": "Sàn Yên Ả",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/1999_Furn_502dizhuan_nuanyidiban_b.webp"
    },
    {
      "id": "pink-spring-flooring",
      "name": "Pink Spring Flooring",
      "viName": "Sàn Ngày Xuân",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2038_Furn_502dizhuan_chunridiban_b.webp"
    },
    {
      "id": "amethyst-flooring",
      "name": "Amethyst Flooring",
      "viName": "Sàn Tử Tinh",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2039_Furn_502dizhuan_zijingdiban_b.webp"
    },
    {
      "id": "floradise-arch",
      "name": "Floradise Arch",
      "viName": "Cổng Vòm Miền Hoa Nở",
      "category": "outdoor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2040_Furn_1705jianzhu_huayexijugongmen_b.webp"
    },
    {
      "id": "floradise-topiary",
      "name": "Floradise Topiary",
      "viName": "Cây Cảnh Miền Hoa Nở",
      "category": "greenery",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2041_Furn_1601lvzhi_huayexijuzhidiao_b.webp"
    },
    {
      "id": "floradise-streetlamp",
      "name": "Floradise Streetlamp",
      "viName": "Đèn Đường Miền Hoa Nở",
      "category": "functional",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2042_Furn_1302zhaoming_huayexijuludeng_b.webp"
    },
    {
      "id": "floradise-blossom-chair",
      "name": "Floradise Blossom Chair",
      "viName": "Ghế Hoa Miền Hoa Nở",
      "category": "basic",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2043_Furn_1102zuoyi_huayexijuhuayi_b.webp"
    },
    {
      "id": "floradise-blossom-table",
      "name": "Floradise Blossom Table",
      "viName": "Bàn Hoa Miền Hoa Nở",
      "category": "basic",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2044_Furn_1103shouna_huayexijuhuazhuo_b.webp"
    },
    {
      "id": "floradise-blossom-shade",
      "name": "Floradise Blossom Shade",
      "viName": "Ô Hoa Lá Miền Hoa Nở",
      "category": "decor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2045_Furn_1704san_huayexijuhuayesan_b.webp"
    },
    {
      "id": "floradise-rocking-chair",
      "name": "Floradise Rocking Chair",
      "viName": "Ghế Bập Bênh Miền Hoa Nở",
      "category": "basic",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2046_Furn_1101chuang_huayexijuyaoyaoyi_b.webp"
    },
    {
      "id": "floradise-seesaw",
      "name": "Floradise Seesaw",
      "viName": "Bập Bênh Miền Hoa Nở",
      "category": "functional",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2047_Furn_1701yule_huayexijuqiaoqiaoban_b.webp"
    },
    {
      "id": "floradise-tent",
      "name": "Floradise Tent",
      "viName": "Lều Miền Hoa Nở",
      "category": "decor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2048_Furn_1606dimian_huayexijuzhangpeng_b.webp"
    },
    {
      "id": "floradise-bathtub",
      "name": "Floradise Bathtub",
      "viName": "Bồn Tắm Miền Hoa Nở",
      "category": "functional",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2049_Furn_1304qingjie_huayexijuyugang_b.webp"
    },
    {
      "id": "floradise-gramophone",
      "name": "Floradise Gramophone",
      "viName": "Máy Hát Miền Hoa Nở",
      "category": "functional",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2050_Furn_1301dianqi_huaxiexijuliushengji_b.webp"
    },
    {
      "id": "floradise-hanging-chair",
      "name": "Floradise Hanging Chair",
      "viName": "Ghế Treo Miền Hoa Nở",
      "category": "basic",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2051_Furn_1102zuoyi_huayexijudiaoyi_b.webp"
    },
    {
      "id": "floradise-stage",
      "name": "Floradise Stage",
      "viName": "Sân Khấu Miền Hoa Nở",
      "category": "outdoor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2052_Furn_1705jianzhu_huayexijuwutai_b.webp"
    },
    {
      "id": "floradise-petal-bridge",
      "name": "Floradise Petal Bridge",
      "viName": "Cầu Hoa Miền Hoa Nở",
      "category": "outdoor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2053_Furn_1702qiao_huayexijuhuaqiao3_b.webp"
    },
    {
      "id": "floradise-fence",
      "name": "Floradise Fence",
      "viName": "Hàng Rào Miền Hoa Nở",
      "category": "outdoor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2054_Furn_1802zhalan_huayexijuweilan_00000000_b.webp"
    },
    {
      "id": "floradise-wishing-fountain",
      "name": "Floradise Wishing Fountain",
      "viName": "Hồ Ước Nguyện Miền Hoa Nở",
      "category": "outdoor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2055_Furn_1606dimian_huayexijuxinyuanchi_b.webp"
    },
    {
      "id": "floradise-potted-plant",
      "name": "Floradise Potted Plant",
      "viName": "Chậu Cây Miền Hoa Nở",
      "category": "decor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2056_Furn_1601lvzhi_huayexijupenzai_b.webp"
    },
    {
      "id": "sprouting-star-fence",
      "name": "Sprouting Star Fence",
      "viName": "Hàng Rào Sao Nảy Mầm",
      "category": "outdoor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2058_luyaxingweilan_00000000_b.webp"
    },
    {
      "id": "sprouting-star-wheelbarrow",
      "name": "Sprouting Star Wheelbarrow",
      "viName": "Xe Đẩy Sao Nảy Mầm",
      "category": "decor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2059_Furn_302dabaijian_luyaxingshoutuiche_b.webp"
    },
    {
      "id": "sprouting-star-pillar-clock",
      "name": "Sprouting Star Pillar Clock",
      "viName": "Đồng Hồ Trụ Sao Nảy Mầm",
      "category": "functional",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2060_Furn_202dianqi_luyaxinglizhuzhong_b.webp"
    },
    {
      "id": "sprouting-star-floor-lamp",
      "name": "Sprouting Star Floor Lamp",
      "viName": "Đèn Sàn Sao Nảy Mầm",
      "category": "functional",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2061_Furn_201zhaoming_luyaxingluodideng_b.webp"
    },
    {
      "id": "sprouting-star-large-planter",
      "name": "Sprouting Star Large Planter",
      "viName": "Chậu Lớn Sao Nảy Mầm",
      "category": "outdoor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2062_Furn_603yuanlin_luyaxingdapenzai_b.webp"
    },
    {
      "id": "sprouting-star-gazebo",
      "name": "Sprouting Star Gazebo",
      "viName": "Đình Nghỉ Sao Nảy Mầm",
      "category": "outdoor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2063_Furn_602outdjiegou_luyaxinghuayuanting_b.webp"
    },
    {
      "id": "sprouting-star-chair",
      "name": "Sprouting Star Chair",
      "viName": "Ghế Đơn Sao Nảy Mầm",
      "category": "basic",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2064_Furn_102zuoyi_luyaxingdanrenyi_b.webp"
    },
    {
      "id": "sprouting-star-round-table",
      "name": "Sprouting Star Round Table",
      "viName": "Bàn Tròn Sao Nảy Mầm",
      "category": "basic",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2065_Furn_103zhuozi_luyaxingchaji_b.webp"
    },
    {
      "id": "sprouting-star-fountain",
      "name": "Sprouting Star Fountain",
      "viName": "Đài Phun Nước Sao Nảy Mầm",
      "category": "outdoor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2066_Furn_604shizheng_luyaxingpenquan_b.webp"
    },
    {
      "id": "sprouting-star-globe",
      "name": "Sprouting Star Globe",
      "viName": "Mô Hình Hành Tinh Sao Nảy Mầm",
      "category": "decor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2067_Furn_301xiaobaijian_luyaxingxingqiuyi_b.webp"
    },
    {
      "id": "sprouting-star-bench",
      "name": "Sprouting Star Bench",
      "viName": "Ghế Đôi Sao Nảy Mầm",
      "category": "basic",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2068_Furn_102zuoyi_luyaxingshuangrenzuoyi_b.webp"
    },
    {
      "id": "sprouting-star-photo-op-frame",
      "name": "Sprouting Star Photo Op Frame",
      "viName": "Khung Chụp Chung Sao Nảy Mầm",
      "category": "decor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2069_Furn_302dabaijian_luyaxingheyingkuang_b.webp"
    },
    {
      "id": "sprouting-star-decorative-door",
      "name": "Sprouting Star Decorative Door",
      "viName": "Cửa Trang Trí Sao Nảy Mầm",
      "category": "decor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2070_Furn_603yuanlin_luyaxingzhuangshimen_b.webp"
    },
    {
      "id": "sprouting-star-plushie-set",
      "name": "Sprouting Star Plushie Set",
      "viName": "Bộ Gấu Bông Sao Nảy Mầm",
      "category": "decor",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2071_Furn_302dabaijian_luyaxingwanouzu_b.webp"
    },
    {
      "id": "sprouting-star-decorative-light",
      "name": "Sprouting Star Decorative Light",
      "viName": "Đèn Trang Trí Sao Nảy Mầm",
      "category": "functional",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2072_Furn_201zhaoming_luyaxingzhuangshideng_b.webp"
    },
    {
      "id": "sprouting-star-wallpaper",
      "name": "Sprouting Star Wallpaper",
      "viName": "Giấy Dán Tường Sao Nảy Mầm",
      "category": "fixtures",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2073_Furn_501qiangzhi_luyaxingqiangzhi_b.webp"
    },
    {
      "id": "sprouting-star-flooring",
      "name": "Sprouting Star Flooring",
      "viName": "Sàn Sao Nảy Mầm",
      "category": "fixtures",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2074_Furn_502dizhuan_luyaxingdiban_b.webp"
    },
    {
      "id": "sprouting-star-round-window",
      "name": "Sprouting Star Round Window",
      "viName": "Cửa Sổ Tròn Sao Nảy Mầm",
      "category": "fixtures",
      "setTheme": {
        "game": "Sprouting Star",
        "value": "Sprouting Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2075_Furn_504chuanghu_luyaxingyuanchuang_b.webp"
    },
    {
      "id": "large-trading-rack",
      "name": "Large Trading Rack",
      "viName": "Kệ Ký Gửi Lớn",
      "category": "other",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2076_Furn_799qita_jishouxiangda_b.webp"
    },
    {
      "id": "medium-trading-rack",
      "name": "Medium Trading Rack",
      "viName": "Kệ Ký Gửi Vừa",
      "category": "other",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2077_Furn_799qita_jishouxiangzhong_b.webp"
    },
    {
      "id": "small-trading-rack",
      "name": "Small Trading Rack",
      "viName": "Kệ Ký Gửi Nhỏ",
      "category": "other",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2078_Furn_799qita_jishouxiangxiao_b.webp"
    },
    {
      "id": "handcrafted-bug-lamp",
      "name": "Handcrafted Bug Lamp",
      "viName": "Đèn Côn Trùng Handmade",
      "category": "functional",
      "setTheme": {
        "game": "Wildwinds Reedgrass",
        "value": "Wildwinds Reedgrass"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2079_Furn_201zhaoming_shouzuochongdeng_b.webp"
    },
    {
      "id": "blues-wall",
      "name": "Blues Wall",
      "viName": "Tường Điệu Blues",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2080_Furn_501qiangzhi_landiaomuwenqiangban_b.webp"
    },
    {
      "id": "verdant-flooring",
      "name": "Verdant Flooring",
      "viName": "Sàn Sắc Xanh",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2081_Furn_502dizhuan_lvyidiban_b.webp"
    },
    {
      "id": "sunpetal-flooring",
      "name": "Sunpetal Flooring",
      "viName": "Sàn Hoa Nắng",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2082_Furn_502dizhuan_qinghuadiban_b.webp"
    },
    {
      "id": "hearth-worn-flooring",
      "name": "Hearth-Worn Flooring",
      "viName": "Sàn Dấu Thời Gian",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2083_Furn_502dizhuan_chuihuodiban_b.webp"
    },
    {
      "id": "dignified-flooring",
      "name": "Dignified Flooring",
      "viName": "Sàn Thanh Nhã",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2084_Furn_502dizhuan_yazhengdiban_b.webp"
    },
    {
      "id": "steel-panel-flooring",
      "name": "Steel Panel Flooring",
      "viName": "Sàn Caro Xám",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2085_Furn_502dizhuan_huigediban_b.webp"
    },
    {
      "id": "verdant-wall",
      "name": "Verdant Wall",
      "viName": "Tường Sắc Xanh",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2088_Furn_501qiangzhi_lvyiqiangban_b.webp"
    },
    {
      "id": "sunpetal-wall-tiles",
      "name": "Sunpetal Wall Tiles",
      "viName": "Gạch Tường Hoa Nắng",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2089_Furn_501qiangzhi_qinghuaqiangzhuan_b.webp"
    },
    {
      "id": "hearth-worn-wall",
      "name": "Hearth-Worn Wall",
      "viName": "Tường Dấu Thời Gian",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2090_Furn_501qiangzhi_chuihuoqiangban_b.webp"
    },
    {
      "id": "dignified-wall",
      "name": "Dignified Wall",
      "viName": "Tường Thanh Nhã",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2091_Furn_501qiangzhi_yazhengqiangban_b.webp"
    },
    {
      "id": "steel-panel-wall",
      "name": "Steel Panel Wall",
      "viName": "Tường Caro Xám",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2092_Furn_501qiangzhi_huigeqiangban_b.webp"
    },
    {
      "id": "blues-flooring",
      "name": "Blues Flooring",
      "viName": "Sàn Điệu Blues",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2093_Furn_502dizhuan_landiaodiban_b.webp"
    },
    {
      "id": "radiant-star-campfire",
      "name": "Radiant Star Campfire",
      "viName": "Lửa Trại Sao Sáng",
      "category": "decor",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2094_Furn_601richang_canlanxinggouhuo_b.webp"
    },
    {
      "id": "radiant-star-camp-crate",
      "name": "Radiant Star Camp Crate",
      "viName": "Rương Cắm Trại Sao Sáng",
      "category": "decor",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2095_Furn_601richang_canlanxingluyingxiang_b.webp"
    },
    {
      "id": "radiant-star-jar",
      "name": "Radiant Star Jar",
      "viName": "Bình Đèn Sao Sáng",
      "category": "decor",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2096_Furn_301xiaobaijian_canlanxingdengping_b.webp"
    },
    {
      "id": "radiant-star-fence",
      "name": "Radiant Star Fence",
      "viName": "Hàng Rào Sao Sáng",
      "category": "outdoor",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2097_canlanxingweilan_00000000_b.webp"
    },
    {
      "id": "radiant-star-bench",
      "name": "Radiant Star Bench",
      "viName": "Ghế Đôi Sao Sáng",
      "category": "basic",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2098_Furn_102zuoyi_canlanxingshuangrenyi_b.webp"
    },
    {
      "id": "radiant-star-streetlamp",
      "name": "Radiant Star Streetlamp",
      "viName": "Đèn Đường Sao Sáng",
      "category": "functional",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2099_Furn_201zhaoming_canlanxingludeng_b.webp"
    },
    {
      "id": "radiant-star-tent",
      "name": "Radiant Star Tent",
      "viName": "Lều Sao Sáng",
      "category": "decor",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2100_Furn_601richang_canlanxingzhangpeng_b.webp"
    },
    {
      "id": "radiant-star-camp-table",
      "name": "Radiant Star Camp Table",
      "viName": "Bàn Cắm Trại Sao Sáng",
      "category": "basic",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2101_Furn_103zhuozi_canlanxingluyingzhuo_b.webp"
    },
    {
      "id": "radiant-star-camp-chair",
      "name": "Radiant Star Camp Chair",
      "viName": "Ghế Cắm Trại Sao Sáng",
      "category": "basic",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2102_Furn_102zuoyi_canlanxingluyingyi_b.webp"
    },
    {
      "id": "radiant-star-camp-wagon",
      "name": "Radiant Star Camp Wagon",
      "viName": "Xe Đẩy Cắm Trại Sao Sáng",
      "category": "decor",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2103_Furn_601richang_canlanxingluyingtuiche_b.webp"
    },
    {
      "id": "radiant-star-rug",
      "name": "Radiant Star Rug",
      "viName": "Thảm Sao Sáng",
      "category": "decor",
      "setTheme": {
        "game": "Radiant Star",
        "value": "Radiant Star"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2104_Furn_303ditan_canlanxingditan_b.webp"
    },
    {
      "id": "grainharvester-s-wheat-barrel",
      "name": "Grainharvester's Wheat Barrel",
      "viName": "Thùng Rơm Gặt Lúa Mạch",
      "category": "decor",
      "setTheme": {
        "game": "Grainharvester",
        "value": "Grainharvester"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2115_Furn_302dabaijian_shisuimaicaotong_b.webp"
    },
    {
      "id": "golden-savanna-wallpaper",
      "name": "Golden Savanna Wallpaper",
      "viName": "Giấy Dán Tường Xavan Hoàng Hôn",
      "category": "fixtures",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2116_Furn_501qiangzhi_luoriyuanqiangzhi_b.webp"
    },
    {
      "id": "golden-savanna-flooring",
      "name": "Golden Savanna Flooring",
      "viName": "Sàn Xavan Hoàng Hôn",
      "category": "fixtures",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2117_Furn_502dizhuan_luoriyuandiban_b.webp"
    },
    {
      "id": "sunset-sandscape-bottle",
      "name": "Sunset Sandscape Bottle",
      "viName": "Bình Cát Chảy Hoàng Hôn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2118_Furn_301xiaobaijian_luoriyuanliushaping_b.webp"
    },
    {
      "id": "golden-savanna-map-stand",
      "name": "Golden Savanna Map Stand",
      "viName": "Giá Bản Đồ Xavan Hoàng Hôn",
      "category": "decor",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2119_Furn_302dabaijian_luoriyuanditujia_b.webp"
    },
    {
      "id": "golden-savanna-expedition-pack",
      "name": "Golden Savanna Expedition Pack",
      "viName": "Gói Thám Hiểm Xavan Hoàng Hôn",
      "category": "decor",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2120_Furn_302dabaijian_luoriyuantanxianbao_b.webp"
    },
    {
      "id": "golden-savanna-tumbleweed",
      "name": "Golden Savanna Tumbleweed",
      "viName": "Cỏ Lăn Xavan Hoàng Hôn",
      "category": "greenery",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2121_Furn_302dabaijian_luoriyuanfengguncao_b.webp"
    },
    {
      "id": "building-block-set",
      "name": "Building Block Set",
      "viName": "Bộ Khối Lắp Ráp Thú Vị",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2122_Furn_302dabaijian_luoriyuanjimuzu_b.webp"
    },
    {
      "id": "golden-savanna-campfire-fish-rack",
      "name": "Golden Savanna Campfire Fish Rack",
      "viName": "Giá Nướng Cá Xavan Hoàng Hôn",
      "category": "decor",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2123_Furn_302dabaijian_luoriyuankaoyujia_b.webp"
    },
    {
      "id": "golden-savanna-tent",
      "name": "Golden Savanna Tent",
      "viName": "Lều Xavan Hoàng Hôn",
      "category": "decor",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2124_Furn_302dabaijian_luoriyuanzhangpeng_b.webp"
    },
    {
      "id": "golden-savanna-camping-lantern",
      "name": "Golden Savanna Camping Lantern",
      "viName": "Đèn Cắm Trại Xavan Hoàng Hôn",
      "category": "functional",
      "setTheme": {
        "game": "Golden Savanna",
        "value": "Golden Savanna"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2125_Furn_301xiaobaijian_luoriyuanxiaobaijian_b.webp"
    },
    {
      "id": "harborlight-water-dispenser",
      "name": "Harborlight Water Dispenser",
      "viName": "Máy Nước Uống Ánh Bạc",
      "category": "functional",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2126_Furn_1605zhuomian_boguangyinshuiji_b.webp"
    },
    {
      "id": "harborlight-navigation-chart",
      "name": "Harborlight Navigation Chart",
      "viName": "Bản Đồ Sao Ánh Bạc",
      "category": "decor",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2127_Furn_1606dimian_boguangxinghangtu_b.webp"
    },
    {
      "id": "harborlight-charging-bookcase",
      "name": "Harborlight Charging Bookcase",
      "viName": "Tủ Sách Nạp Năng Lượng Ánh Bạc",
      "category": "basic",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2128_Furn_1103shouna_boguangchongnengshugui_b.webp"
    },
    {
      "id": "harborlight-signal-mood-light",
      "name": "Harborlight Signal Mood Light",
      "viName": "Đèn Tạo Không Gian Ánh Bạc",
      "category": "functional",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2129_Furn_1302zhaoming_boguangqihangdeng_b.webp"
    },
    {
      "id": "harborlight-patrol-desk",
      "name": "Harborlight Patrol Desk",
      "viName": "Bàn Tuần Tra Ánh Bạc",
      "category": "basic",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2130_Furn_1103shouna_boguangxunchazhuo_b.webp"
    },
    {
      "id": "harborlight-patrol-chair",
      "name": "Harborlight Patrol Chair",
      "viName": "Ghế Tuần Tra Ánh Bạc",
      "category": "basic",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2131_Furn_1102zuoyi_boguangxunchayi_b.webp"
    },
    {
      "id": "live-display",
      "name": "Live Display",
      "viName": "Màn Hình Hiển Thị Thời Gian Thực",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2132_Furn_1502bigua_boguangxianshiping_b.webp"
    },
    {
      "id": "urban-trash-can",
      "name": "Urban Trash Can",
      "viName": "Thùng Rác Góc Thành Phố",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2133_Furn_1403lajitong_boguanglajitong_b.webp"
    },
    {
      "id": "harborlight-louvered-wallpaper",
      "name": "Harborlight Louvered Wallpaper",
      "viName": "Giấy Dán Tường Cửa Chớp Ánh Bạc",
      "category": "fixtures",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2134_Furn_1202bizhi_boguangbaiyeqiangzhi_b.webp"
    },
    {
      "id": "harborlight-plush-flooring",
      "name": "Harborlight Plush Flooring",
      "viName": "Sàn Bông Xù Ánh Bạc",
      "category": "fixtures",
      "setTheme": {
        "game": "Harborlight",
        "value": "Harborlight"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2135_Furn_1203diban_boguangmaorongdiban_b.webp"
    },
    {
      "id": "prism-window",
      "name": "Prism Window",
      "viName": "Cửa Sổ Nhỏ Khúc Xạ",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2136_Furn_504chuanghu_yingxueyancaichuang_b.webp"
    },
    {
      "id": "icy-fluorite-armchair",
      "name": "Icy Fluorite Armchair",
      "viName": "Sofa Huỳnh Thạch Tuyết",
      "category": "basic",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2137_Furn_102zuoyi_yingxueyanshafa_b.webp"
    },
    {
      "id": "icy-fluorite-gem-set",
      "name": "Icy Fluorite Gem Set",
      "viName": "Bộ Đá Huỳnh Thạch Tuyết",
      "category": "decor",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2138_Furn_302dabaijian_yingxueyanbaoshizu_b.webp"
    },
    {
      "id": "icy-fluorite-fireplace",
      "name": "Icy Fluorite Fireplace",
      "viName": "Lò Sưởi Huỳnh Thạch Tuyết",
      "category": "functional",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2139_Furn_302dabaijian_yingxueyanbilu_b.webp"
    },
    {
      "id": "icy-fluorite-lapidary-bench",
      "name": "Icy Fluorite Lapidary Bench",
      "viName": "Bàn Gia Công Huỳnh Thạch Tuyết",
      "category": "functional",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2140_Furn_302dabaijian_yingxueyanjiagongtai_b.webp"
    },
    {
      "id": "icy-fluorite-rug",
      "name": "Icy Fluorite Rug",
      "viName": "Thảm Huỳnh Thạch Tuyết",
      "category": "decor",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2141_Furn_303ditan_yingxueyanditan_b.webp"
    },
    {
      "id": "icy-fluorite-wallpaper",
      "name": "Icy Fluorite Wallpaper",
      "viName": "Giấy Dán Tường Huỳnh Thạch Tuyết",
      "category": "fixtures",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2142_Furn_501qiangzhi_yingxueyanqiangzhi_b.webp"
    },
    {
      "id": "icy-fluorite-flooring",
      "name": "Icy Fluorite Flooring",
      "viName": "Sàn Huỳnh Thạch Tuyết",
      "category": "fixtures",
      "setTheme": {
        "game": "Icy Fluorite",
        "value": "Icy Fluorite"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2143_Furn_502dizhuan_yingxueyandizhuan_b.webp"
    },
    {
      "id": "harvestsong-grow-bed",
      "name": "Harvestsong Grow Bed",
      "viName": "Giá Trồng Trọt Điệu Mùa Bội Thu",
      "category": "decor",
      "setTheme": {
        "game": "Harvestsong",
        "value": "Harvestsong"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2144_Furn_104jiazi_tingfengnianzhongzhijia_b.webp"
    },
    {
      "id": "straw-hat-wall-light",
      "name": "Straw Hat Wall Light",
      "viName": "Đèn Tường Mũ Đồng Cỏ",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2145_Furn_201zhaoming_muliuyunbideng_b.webp"
    },
    {
      "id": "photo-moment-of-inspiration",
      "name": "Photo: Moment of Inspiration",
      "viName": "Ảnh Khoảnh Khắc Cảm Hứng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2146_Furn_401bigua_lingganshikexiangpian_b.webp"
    },
    {
      "id": "photo-drifting-plushie",
      "name": "Photo: Drifting Plushie",
      "viName": "Ảnh Gấu Bông Trôi Dạt",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2147_Furn_401bigua_piaoliuwanouxiangpian_b.webp"
    },
    {
      "id": "photo-plushie-tea-party",
      "name": "Photo: Plushie Tea Party",
      "viName": "Ảnh Trà Chiều Gấu Bông",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2148_Furn_401bigua_wanouxiawuchaxiangpian_b.webp"
    },
    {
      "id": "photo-secret-in-the-sand",
      "name": "Photo: Secret in the Sand",
      "viName": "Ảnh Bí Mật Trong Cát",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2149_Furn_401bigua_shalidemimixiangpian_b.webp"
    },
    {
      "id": "photo-night-patrol-squad",
      "name": "Photo: Night Patrol Squad",
      "viName": "Ảnh Đội Tuần Đêm",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2150_Furn_401bigua_yexunxiaoduixiangpian_b.webp"
    },
    {
      "id": "photo-the-real-treasure",
      "name": "Photo: The Real Treasure",
      "viName": "Ảnh Kho Báu Đích Thực",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2151_Furn_401bigua_zhenzhengdebaozangxiangpian_b.webp"
    },
    {
      "id": "photo-balanced-diet",
      "name": "Photo: Balanced Diet",
      "viName": "Ảnh Chế Độ Ăn Uống Cân Bằng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2152_Furn_401bigua_junhengyinshixiangpian_b.webp"
    },
    {
      "id": "photo-sunset-resolve",
      "name": "Photo: Sunset Resolve",
      "viName": "Ảnh Hoàng Hôn Nhiệt Huyết",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2153_Furn_401bigua_rexuexiyangxiangpian_b.webp"
    },
    {
      "id": "photo-beetle-battle",
      "name": "Photo: Beetle Battle",
      "viName": "Ảnh Đấu Bọ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2154_Furn_401bigua_douchongduizhanxiangpian_b.webp"
    },
    {
      "id": "medowlyn-s-first-handmade-plushie",
      "name": "Medowlyn's First Handmade Plushie",
      "viName": "Gấu Bông Đầu Đời Của Medowlyn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2158_Furn_302dabaijian_mianduolichumiewanou_b.webp"
    },
    {
      "id": "silver-daikabutomaru-statue",
      "name": "Silver Daikabutomaru Statue",
      "viName": "Tượng Daikabutomaru Bạc",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2160_Furn_301xiaobaijian_yindadouwanxiang_b.webp"
    },
    {
      "id": "iron-daikabutomaru-statue",
      "name": "Iron Daikabutomaru Statue",
      "viName": "Tượng Daikabutomaru Sắt",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2161_Furn_301xiaobaijian_tiedadouwanxiang_b.webp"
    },
    {
      "id": "bronze-daikabutomaru-statue",
      "name": "Bronze Daikabutomaru Statue",
      "viName": "Tượng Daikabutomaru Đồng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2162_Furn_301xiaobaijian_tongdadouwanxiang_b.webp"
    },
    {
      "id": "wooden-daikabutomaru-statue",
      "name": "Wooden Daikabutomaru Statue",
      "viName": "Tượng Daikabutomaru Gỗ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2163_Furn_301xiaobaijian_mudadouwanxiang_b.webp"
    },
    {
      "id": "low-stone-fence",
      "name": "Low Stone Fence",
      "viName": "Hàng Rào Đá Thấp Tự Nhiên",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2164_zirananshizhalan_00000000_b.webp"
    },
    {
      "id": "darkwood-fence",
      "name": "Darkwood Fence",
      "viName": "Hàng Rào Gỗ Tối Màu",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2165_shenmuzhalan_00000000_b.webp"
    },
    {
      "id": "safety-barricade",
      "name": "Safety Barricade",
      "viName": "Hàng Rào An Toàn",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2166_anquanhulan_00000000_b.webp"
    },
    {
      "id": "crowd-barrier",
      "name": "Crowd Barrier",
      "viName": "Rào Chắn Đám Đông",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2167_tiemahulan_00000000_b.webp"
    },
    {
      "id": "simple-floating-platform",
      "name": "Simple Floating Platform",
      "viName": "Ván Nổi Đơn Giản",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2169_Furn_607shuimianbaijian_jianyifuban_b.webp"
    },
    {
      "id": "paper-boat-lantern",
      "name": "Paper Boat Lantern",
      "viName": "Hoa Đăng Thuyền Giấy",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2170_Furn_607shuimianbaijian_zhichuanshuideng_b.webp"
    },
    {
      "id": "grand-opening-box-sofa",
      "name": "Grand Opening Box Sofa",
      "viName": "Sofa \"Chúc Mừng Khai Trương\"",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2172_Furn_102zuoyi_qingzhukaiyeshafa_b.webp"
    },
    {
      "id": "sapientia-saeculorum-chair",
      "name": "Sapientia Saeculorum Chair",
      "viName": "Ghế \"Thông Thái\"",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2173_Furn_102zuoyi_bogutongjinyi_b.webp"
    },
    {
      "id": "lost-and-found-box-tower",
      "name": "Lost-and-Found Box Tower",
      "viName": "Tháp Thùng Carton Tìm Lại Được",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2174_Furn_302dabaijian_shierfudezhixiangta_b.webp"
    },
    {
      "id": "under-the-stars-cinema",
      "name": "Under-the-Stars Cinema",
      "viName": "Rạp Chiếu Ngoài Trời Dưới Trời Sao",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2175_Furn_206yule_loutianyingyuan_b.webp"
    },
    {
      "id": "hassle-free-robot-vacuum",
      "name": "Hassle-Free Robot Vacuum",
      "viName": "Robot Hút Bụi Nhàn Tênh",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2176_Furn_202dianqi_shengshishenglisaodiji_b.webp"
    },
    {
      "id": "soda-pop-pop-lamp",
      "name": "Soda Pop-Pop Lamp",
      "viName": "Đèn Soda Pop-Pop",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2177_Furn_201zhaoming_qishuibobodeng_b.webp"
    },
    {
      "id": "bright-skies-tea-set",
      "name": "Bright Skies Tea Set",
      "viName": "Bộ Ấm Trà Trời Quang",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2178_Furn_301xiaobaijian_qingkongpaiyunchajuzu_b.webp"
    },
    {
      "id": "simple-brazier-stand",
      "name": "Simple Brazier Stand",
      "viName": "Giá Đỡ Chậu Lửa Đơn Giản",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2180_Furn_302dabaijian_zhilihuoba_b.webp"
    },
    {
      "id": "aquaponics-grow-bed",
      "name": "Aquaponics Grow Bed",
      "viName": "Giàn Trồng Rau Nuôi Cá Cộng Sinh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2188_Furn_302dabaijian_yucaigongshengzhongzhijia_b.webp"
    },
    {
      "id": "verdant-bloom-topiary",
      "name": "Verdant Bloom Topiary",
      "viName": "Cây Cảnh Nở Rộ",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2189_Furn_302dabaijian_lvyezhanfangzhidiao_b.webp"
    },
    {
      "id": "pufferfish-teacup",
      "name": "Pufferfish Teacup",
      "viName": "Tách Trà Cá Nóc",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2190_Furn_301xiaobaijian_tuntunchabei_b.webp"
    },
    {
      "id": "koin-bank",
      "name": "Koin Bank",
      "viName": "Hũ Đựng Tiền Cá Koi",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2191_Furn_301xiaobaijian_liyucunqianguan_b.webp"
    },
    {
      "id": "verdant-guardian-topiary",
      "name": "Verdant Guardian Topiary",
      "viName": "Cây Cảnh Người Bảo Hộ",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2192_Furn_302dabaijian_lvyeshouhouzhidiao_b.webp"
    },
    {
      "id": "ground-beetle-wall-clock",
      "name": "Ground Beetle Wall Clock",
      "viName": "Đồng Hồ Treo Tường Bọ Cánh Cứng",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2193_Furn_202dianqi_bujiaguazhong_b.webp"
    },
    {
      "id": "firefly-wall-light",
      "name": "Firefly Wall Light",
      "viName": "Đèn Tường Đom Đóm",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2194_Furn_201zhaoming_yinghuobideng_b.webp"
    },
    {
      "id": "stone-garden-basic-wall",
      "name": "Stone Garden Basic Wall",
      "viName": "Tường Cơ Bản Vườn Đá",
      "category": "outdoor",
      "setTheme": {
        "game": "Stone Garden",
        "value": "Stone Garden"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2198_shiyuanqiang_0000_b.webp"
    },
    {
      "id": "amira-table",
      "name": "Amira Table",
      "viName": "Bàn Bài Amira",
      "category": "other",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2200_Furn_1103shouna_amilapaizhuo_b.webp"
    },
    {
      "id": "azure-mattock-in-the-stone",
      "name": "Azure Mattock in the Stone",
      "viName": "Rìu Trong Đá Lam",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2220_Furn_1606dimian_canglanshizhongfu_b.webp"
    },
    {
      "id": "azure-fluorite-steps",
      "name": "Azure Fluorite Steps",
      "viName": "Bậc Thang Huỳnh Thạch Lam",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2221_Furn_1703xiepo_canglanyingshitaijie_b.webp"
    },
    {
      "id": "azure-fluorite-arch",
      "name": "Azure Fluorite Arch",
      "viName": "Cổng Vòm Huỳnh Thạch Xanh Xám",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2222_Furn_1606dimian_canglanyingshigongmen_b.webp"
    },
    {
      "id": "florium-gift-sleigh",
      "name": "Florium Gift Sleigh",
      "viName": "Xe Trượt Tuyết Quà & Hoa Leo",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2225_Furn_1102zuoyi_huaxilihexueqiao_b.webp"
    },
    {
      "id": "florium-waltz-pillar",
      "name": "Florium Waltz Pillar",
      "viName": "Cột Điệu Valse Hoa Leo",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2226_Furn_1606dimian_huaxiyuanwuqulizhu_b.webp"
    },
    {
      "id": "florium-secret-bench",
      "name": "Florium Secret Bench",
      "viName": "Ghế Đôi Hoa Leo",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2229_Furn_1102zuoyi_huaximijingshuangrenyi_b.webp"
    },
    {
      "id": "moonlit-crane-plum-pavilion",
      "name": "Moonlit Crane & Plum Pavilion",
      "viName": "Đình Mai Trăng Soi Hạc Đậu",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2230_Furn_1705jianzhu_yuexiheximeihuating_b.webp"
    },
    {
      "id": "moonlit-crane-scroll-stand",
      "name": "Moonlit Crane Scroll Stand",
      "viName": "Giá Tranh Trăng Soi Hạc Tiên",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2231_Furn_1606dimian_yuezhaoxianheruhuajia_b.webp"
    },
    {
      "id": "plum-perched-crane-rock",
      "name": "Plum-Perched Crane Rock",
      "viName": "Đá Tiên Hạc Ngự Mai",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2232_Furn_1606dimian_xianhemeixigushanshi_b.webp"
    },
    {
      "id": "peach-grove-master-pond",
      "name": "Peach Grove Master Pond",
      "viName": "Hồ Nước Rừng Đào Kiếm Hiệp",
      "category": "outdoor",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2234_Furn_1606dimian_taolinxiafengshuichi_b.webp"
    },
    {
      "id": "peach-grove-master-wooden-dummy",
      "name": "Peach Grove Master Wooden Dummy",
      "viName": "Cọc Người Gỗ Rừng Đào Kiếm Hiệp",
      "category": "functional",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2235_Furn_1606dimian_taolinxiafengmurenzhuang_b.webp"
    },
    {
      "id": "peach-grove-master-plum-blossom-poles",
      "name": "Peach Grove Master Plum Blossom Poles",
      "viName": "Cọc Hoa Mai Rừng Đào Kiếm Hiệp",
      "category": "functional",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2236_Furn_1606dimian_taolinxiafengmeihuazhuang_b.webp"
    },
    {
      "id": "peach-grove-master-potted-plant",
      "name": "Peach Grove Master Potted Plant",
      "viName": "Chậu Cây Rừng Đào Kiếm Hiệp",
      "category": "greenery",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2237_Furn_1601lvzhi_taolinxiafengpenzai_b.webp"
    },
    {
      "id": "peach-grove-master-bench",
      "name": "Peach Grove Master Bench",
      "viName": "Ghế Dài Rừng Đào Kiếm Hiệp",
      "category": "basic",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2238_Furn_1102zuoyi_taolinxiafengchangdeng_b.webp"
    },
    {
      "id": "master-s-weapon-rack",
      "name": "Master's Weapon Rack",
      "viName": "Giá Vũ Khí Hiệp Khách",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2239_Furn_1103shouna_chuanshiwuqijia_b.webp"
    },
    {
      "id": "peach-grove-master-vat",
      "name": "Peach Grove Master Vat",
      "viName": "Chum Nước Rừng Đào Kiếm Hiệp",
      "category": "outdoor",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2240_Furn_1606dimian_taolinxifengshuigang_b.webp"
    },
    {
      "id": "master-s-incense-burner",
      "name": "Master's Incense Burner",
      "viName": "Lư Hương Hiệp Khách",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2241_Furn_1605zhuomian_chuantongxianglu_b.webp"
    },
    {
      "id": "peach-grove-master-wallpaper",
      "name": "Peach Grove Master Wallpaper",
      "viName": "Giấy Dán Tường Rừng Đào Kiếm Hiệp",
      "category": "fixtures",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2242_Furn_1202bizhi_taolinxiafengqiangzhi_b.webp"
    },
    {
      "id": "peach-grove-master-flooring",
      "name": "Peach Grove Master Flooring",
      "viName": "Sàn Rừng Đào Kiếm Hiệp",
      "category": "fixtures",
      "setTheme": {
        "game": "Peach Grove Master",
        "value": "Peach Grove Master"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2243_Furn_1203diban_taolinxiafengdiban_b.webp"
    },
    {
      "id": "avocuddle-experimental-planter-box",
      "name": "Avocuddle Experimental Planter Box",
      "viName": "Hộp Thí Nghiệm Trái Cây Vui Nhộn",
      "category": "decor",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2244_Furn_1103shouna_guoguoleshiyanxiang_b.webp"
    },
    {
      "id": "avocuddle-wind-chime",
      "name": "Avocuddle Wind Chime",
      "viName": "Chuông Gió Trái Cây Vui Nhộn",
      "category": "decor",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2245_Furn_1501dinggua_guoguolefengling_b.webp"
    },
    {
      "id": "avocuddle-lounge-chair",
      "name": "Avocuddle Lounge Chair",
      "viName": "Sofa Trái Cây Vui Nhộn",
      "category": "basic",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2246_Furn_1102zuoyi_guoguoleshafa_b.webp"
    },
    {
      "id": "avocuddle-wall-lamp",
      "name": "Avocuddle Wall Lamp",
      "viName": "Đèn Tường Trái Cây Vui Nhộn",
      "category": "functional",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2247_Furn_1302zhaoming_guoguolebideng_b.webp"
    },
    {
      "id": "whimsical-storybook",
      "name": "Whimsical Storybook",
      "viName": "Sách Cổ Tích Đáng Yêu",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2248_Furn_1605zhuomian_guoguoletonghuashu_b.webp"
    },
    {
      "id": "avocuddle-corner-cabinet",
      "name": "Avocuddle Corner Cabinet",
      "viName": "Tủ Góc Trái Cây Vui Nhộn",
      "category": "basic",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2249_Furn_1103shouna_guoguolezhuanjiaogui_b.webp"
    },
    {
      "id": "whimsical-sprout-planter",
      "name": "Whimsical Sprout Planter",
      "viName": "Chậu Mầm Non Đáng Yêu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2250_Furn_1606dimian_guoguoleyayapen_b.webp"
    },
    {
      "id": "avocuddle-toolkit",
      "name": "Avocuddle Toolkit",
      "viName": "Bộ Công Cụ Trái Cây Vui Nhộn",
      "category": "basic",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2251_Furn_1605zhuomian_guoguolegongjuzu_b.webp"
    },
    {
      "id": "avocuddle-flooring",
      "name": "Avocuddle Flooring",
      "viName": "Sàn Trái Cây Vui Nhộn",
      "category": "fixtures",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2252_Furn_1203diban_guoguolediban_b.webp"
    },
    {
      "id": "avocuddle-wallpaper",
      "name": "Avocuddle Wallpaper",
      "viName": "Giấy Dán Tường Trái Cây Vui Nhộn",
      "category": "fixtures",
      "setTheme": {
        "game": "Avocuddle",
        "value": "Avocuddle"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2253_Furn_1202bizhi_guoguoleqiangzhi_b.webp"
    },
    {
      "id": "emerald-garden-lush-hour-flowerbed",
      "name": "Emerald Garden Lush-Hour Flowerbed",
      "viName": "Bồn Hoa Đồng Cỏ Xanh",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2254_Furn_1301dianqi_lvyecongconghuatan_b.webp"
    },
    {
      "id": "ginkgo-rosette-rug",
      "name": "Ginkgo Rosette Rug",
      "viName": "Thảm Hoa Hạnh Thu Sang",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2255_Furn_1402ditan_zhiqiuxinghuatan_b.webp"
    },
    {
      "id": "hive-sweet-hive-wall-decor",
      "name": "Hive Sweet Hive Wall Decor",
      "viName": "Dây Treo Mái Ấm Ngọt Ngào",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2256_Furn_1502bigua_tianmizhijiaguashi_b.webp"
    },
    {
      "id": "snail-candle",
      "name": "Snail Candle",
      "viName": "Nến Ốc Sên",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2257_Furn_1302zhaoming_xiaowolazhu_b.webp"
    },
    {
      "id": "fish-fountain",
      "name": "Fish Fountain",
      "viName": "Đài Phun Nước Duyên Dáng",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2258_Furn_1606dimian_yuyongpenquan_b.webp"
    },
    {
      "id": "heart-cockle-wall-lamp",
      "name": "Heart Cockle Wall Lamp",
      "viName": "Đèn Tường Sò Tim",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2259_Furn_1302zhaoming_xinhabideng_b.webp"
    },
    {
      "id": "spring-meadow-patch",
      "name": "Spring Meadow Patch",
      "viName": "Bụi Cỏ Ý Xuân",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2260_Furn_1601lvzhi_chunyicaocong_b.webp"
    },
    {
      "id": "breezy-bloom-dining-table",
      "name": "Breezy Bloom Dining Table",
      "viName": "Bàn Ăn Hương Hoa Tươi Mát",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2261_Furn_1103shouna_qingxinhuayicanzhuo_b.webp"
    },
    {
      "id": "good-eats-lightbox-sign",
      "name": "Good Eats Lightbox Sign",
      "viName": "Biển Hiệu Quán Ăn Ngon",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2262_Furn_1606dimian_meiweicanbazhaopai_b.webp"
    },
    {
      "id": "pepper-streetlamp",
      "name": "Pepper Streetlamp",
      "viName": "Đèn Đường Hạt Tiêu",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2263_Furn_1302zhaoming_jiaoguoludeng_b.webp"
    },
    {
      "id": "rounded-wooden-stand",
      "name": "Rounded Wooden Stand",
      "viName": "Bục Trưng Bày Gỗ Tròn",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2264_Furn_1606dimian_yuanmuzhantai_b.webp"
    },
    {
      "id": "holiday-thatched-stall",
      "name": "Holiday Thatched Stall",
      "viName": "Sạp Nhỏ Mái Tranh Ngày Nghỉ",
      "category": "basic",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2268_Furn_1103shouna_jiaricaodingxiaotan_b.webp"
    },
    {
      "id": "holiday-darkwood-stall",
      "name": "Holiday Darkwood Stall",
      "viName": "Sạp Nhỏ Gỗ Sẫm Ngày Nghỉ",
      "category": "basic",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2269_Furn_1103shouna_jiarishenmuxiaotan_b.webp"
    },
    {
      "id": "holiday-signpost",
      "name": "Holiday Signpost",
      "viName": "Biển Báo Ngày Nghỉ",
      "category": "decor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2270_Furn_1606dimian_jiarilupai_b.webp"
    },
    {
      "id": "holiday-seafood-crates",
      "name": "Holiday Seafood Crates",
      "viName": "Thùng Thủy Sản Ngày Nghỉ",
      "category": "decor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2271_Furn_1606dimian_jiarishuichanxiang_b.webp"
    },
    {
      "id": "holiday-pitcher",
      "name": "Holiday Pitcher",
      "viName": "Bình Miệng Rộng Ngày Nghỉ",
      "category": "outdoor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2272_Furn_1606dimian_jiaridazuigang_b.webp"
    },
    {
      "id": "holiday-parasol",
      "name": "Holiday Parasol",
      "viName": "Ô Che Nắng Ngày Nghỉ",
      "category": "decor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2273_Furn_1704san_jiarizheyangsan_b.webp"
    },
    {
      "id": "holiday-fishing-net-rack",
      "name": "Holiday Fishing Net Rack",
      "viName": "Giàn Lưới Cá Ngày Nghỉ",
      "category": "decor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2274_Furn_1606dimian_jiariyuwangjia_b.webp"
    },
    {
      "id": "holiday-lounger",
      "name": "Holiday Lounger",
      "viName": "Ghế Nằm Ngày Nghỉ",
      "category": "basic",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2275_Furn_1102zuoyi_jiaritangyi_b.webp"
    },
    {
      "id": "holiday-refreshment-tray",
      "name": "Holiday Refreshment Tray",
      "viName": "Set Đồ Uống Đặc Chế Ngày Nghỉ",
      "category": "decor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2276_Furn_1605zhuomian_jiariyinpinzu_b.webp"
    },
    {
      "id": "holiday-bucket",
      "name": "Holiday Bucket",
      "viName": "Xô Nước Ngày Nghỉ",
      "category": "decor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2277_Furn_1606dimian_jiarishuitong_b.webp"
    },
    {
      "id": "holiday-special-beverage-barrel",
      "name": "Holiday Special Beverage Barrel",
      "viName": "Thùng Chứa Đồ Uống Đặc Chế Ngày Nghỉ",
      "category": "decor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2278_Furn_1606dimian_jiarichucangtong_b.webp"
    },
    {
      "id": "holiday-fishing-boat",
      "name": "Holiday Fishing Boat",
      "viName": "Thuyền Đánh Cá Ngày Nghỉ",
      "category": "outdoor",
      "setTheme": {
        "game": "Holiday",
        "value": "Holiday"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2279_Furn_1604shuimian_jiariyuchuan_b.webp"
    },
    {
      "id": "leisurely-pause-lotus-scroll-stand",
      "name": "Leisurely Pause Lotus Scroll Stand",
      "viName": "Giá Tranh Ngắm Sen Nhàn Nhã",
      "category": "basic",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2280_Furn_1606dimian_dexianguahuajia_b.webp"
    },
    {
      "id": "leisurely-pause-lotus-lantern",
      "name": "Leisurely Pause Lotus Lantern",
      "viName": "Đèn Sen Vuông Nhàn Nhã",
      "category": "functional",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2281_Furn_1302zhaoming_dexianfanghedeng_b.webp"
    },
    {
      "id": "leisurely-pause-skiff",
      "name": "Leisurely Pause Skiff",
      "viName": "Thuyền Con Nhàn Nhã",
      "category": "outdoor",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2282_Furn_1604shuimian_dexianpianzhou_b.webp"
    },
    {
      "id": "leisurely-pause-streetlamp",
      "name": "Leisurely Pause Streetlamp",
      "viName": "Đèn Đường Nhàn Nhã",
      "category": "functional",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2283_Furn_1302zhaoming_dexianludeng_b.webp"
    },
    {
      "id": "leisurely-pause-bamboo-chair",
      "name": "Leisurely Pause Bamboo Chair",
      "viName": "Ghế Tre Nhàn Nhã",
      "category": "basic",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2284_Furn_1102zuoyi_dexianzhuyi_b.webp"
    },
    {
      "id": "leisurely-pause-stove",
      "name": "Leisurely Pause Stove",
      "viName": "Lò Lửa Nhàn Nhã",
      "category": "decor",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2285_Furn_1605zhuomian_dexianhuolu_b.webp"
    },
    {
      "id": "leisurely-pause-tea-table",
      "name": "Leisurely Pause Tea Table",
      "viName": "Bàn Trà Nhàn Nhã",
      "category": "basic",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2286_Furn_1103shouna_dexianchaji_b.webp"
    },
    {
      "id": "leisurely-pause-lotus-bowl",
      "name": "Leisurely Pause Lotus Bowl",
      "viName": "Chậu Ngắm Sen Nhàn Nhã",
      "category": "greenery",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2287_Furn_1601lvzhi_dexianshanghepenzai_b.webp"
    },
    {
      "id": "leisurely-pause-patio-umbrella",
      "name": "Leisurely Pause Patio Umbrella",
      "viName": "Ô Che Nắng Nhàn Nhã",
      "category": "decor",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2288_Furn_1704san_dexianzheyangsan_b.webp"
    },
    {
      "id": "leisurely-pause-tea-stove",
      "name": "Leisurely Pause Tea Stove",
      "viName": "Bếp Đun Trà Nhàn Nhã",
      "category": "decor",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2289_Furn_1606dimian_dexianchalu_b.webp"
    },
    {
      "id": "leisurely-pause-octagonal-well",
      "name": "Leisurely Pause Octagonal Well",
      "viName": "Giếng Nước Bát Giác Nhàn Nhã",
      "category": "outdoor",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2290_Furn_1606dimian_dexianbajiaoshuijin_b.webp"
    },
    {
      "id": "leisurely-pause-wooden-bucket",
      "name": "Leisurely Pause Wooden Bucket",
      "viName": "Thùng Gỗ Nhàn Nhã",
      "category": "decor",
      "setTheme": {
        "game": "Leisurely Pause",
        "value": "Leisurely Pause"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2291_Furn_1606dimian_dexianmutong_b.webp"
    },
    {
      "id": "general-store-display-table",
      "name": "General Store Display Table",
      "viName": "Sạp Hàng Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2292_Furn_1606dimian_xiaomaibuhuotan_b.webp"
    },
    {
      "id": "general-store-stool",
      "name": "General Store Stool",
      "viName": "Ghế Thấp Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2293_Furn_1102zuoyi_xiaomaibuaideng_b.webp"
    },
    {
      "id": "general-store-counter",
      "name": "General Store Counter",
      "viName": "Quầy Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2294_Furn_1103shouna_xiaomaibuguitai_b.webp"
    },
    {
      "id": "general-store-corner-counter",
      "name": "General Store Corner Counter",
      "viName": "Quầy Góc Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2295_Furn_1103shouna_xiaomaibuzhuanjiaoguita_b.webp"
    },
    {
      "id": "general-store-snack-rack",
      "name": "General Store Snack Rack",
      "viName": "Kệ Đồ Ăn Vặt Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2296_Furn_1502bigua_xiaomaibulingshijia_b.webp"
    },
    {
      "id": "general-store-calendar",
      "name": "General Store Calendar",
      "viName": "Lịch Tạp Hóa",
      "category": "decor",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2297_Furn_1502bigua_xiaomaiburili_b.webp"
    },
    {
      "id": "general-store-magazine-rack",
      "name": "General Store Magazine Rack",
      "viName": "Kệ Báo Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2298_Furn_1606dimian_xiaomaibubaokanjia_b.webp"
    },
    {
      "id": "general-store-canned-food-shelf",
      "name": "General Store Canned Food Shelf",
      "viName": "Kệ Đồ Hộp Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2299_Furn_1502bigua_xiaomaibuguantoujia_b.webp"
    },
    {
      "id": "general-store-shelf",
      "name": "General Store Shelf",
      "viName": "Kệ Hàng Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2300_Furn_1606dimian_xiaomaibuhuojia_b.webp"
    },
    {
      "id": "general-store-drink-crate",
      "name": "General Store Drink Crate",
      "viName": "Thùng Đồ Uống Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2301_Furn_1605zhuomian_xiaomaibuyinliaoxiang_b.webp"
    },
    {
      "id": "general-store-freezer",
      "name": "General Store Freezer",
      "viName": "Tủ Đông Tạp Hóa",
      "category": "basic",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2302_Furn_1301dianqi_xiaomaibubinggui_b.webp"
    },
    {
      "id": "general-store-ceiling-fan",
      "name": "General Store Ceiling Fan",
      "viName": "Quạt Treo Tạp Hóa",
      "category": "functional",
      "setTheme": {
        "game": "General Store",
        "value": "General Store"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2303_Furn_1301dianqi_xiaomaibudiaoshan_b.webp"
    },
    {
      "id": "amberfall-rough-pink-gems",
      "name": "Amberfall Rough Pink Gems",
      "viName": "Đá Quý Hồng Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2304_Furn_1605zhuomian_qianpocaibaofen_b.webp"
    },
    {
      "id": "amberfall-rough-green-gems",
      "name": "Amberfall Rough Green Gems",
      "viName": "Đá Quý Lục Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2305_Furn_1605zhuomian_qianpocaibaolv_b.webp"
    },
    {
      "id": "amberfall-rough-yellow-gems",
      "name": "Amberfall Rough Yellow Gems",
      "viName": "Đá Quý Vàng Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2306_Furn_1605zhuomian_qianpocaibaohuang_b.webp"
    },
    {
      "id": "amberfall-rough-red-gems",
      "name": "Amberfall Rough Red Gems",
      "viName": "Đá Quý Đỏ Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2307_Furn_1605zhuomian_qianpocaibaohong_b.webp"
    },
    {
      "id": "amberfall-rough-blue-gems",
      "name": "Amberfall Rough Blue Gems",
      "viName": "Đá Quý Lam Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2308_Furn_1605zhuomian_qianpocaibaolan_b.webp"
    },
    {
      "id": "amberfall-pink-gems",
      "name": "Amberfall Pink Gems",
      "viName": "Mỏ Tinh Thể Hồng Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2309_Furn_1606dimian_caibaojingkuangfen_b.webp"
    },
    {
      "id": "amberfall-green-gems",
      "name": "Amberfall Green Gems",
      "viName": "Mỏ Tinh Thể Lục Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2310_Furn_1606dimian_caibaojingkuanglv_b.webp"
    },
    {
      "id": "amberfall-yellow-gems",
      "name": "Amberfall Yellow Gems",
      "viName": "Mỏ Tinh Thể Vàng Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2311_Furn_1606dimian_caibaojingkuanghuang_b.webp"
    },
    {
      "id": "amberfall-red-gems",
      "name": "Amberfall Red Gems",
      "viName": "Mỏ Tinh Thể Đỏ Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2312_Furn_1606dimian_caibaojingkuanghong_b.webp"
    },
    {
      "id": "amberfall-blue-gems",
      "name": "Amberfall Blue Gems",
      "viName": "Mỏ Tinh Thể Lam Amberfall",
      "category": "decor",
      "setTheme": {
        "game": "Amberfall",
        "value": "Amberfall"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2313_Furn_1606dimian_caibaojingkuanglan_b.webp"
    },
    {
      "id": "birthday-starwish-keepsake-photo",
      "name": "Birthday Starwish Keepsake Photo",
      "viName": "Ảnh Sinh Nhật Gửi Gắm Ánh Sao",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2314_Furn_1605zhuomian_shengrixingyuanjinianzhao_b.webp"
    },
    {
      "id": "reading-room-bookshelf",
      "name": "Reading Room Bookshelf",
      "viName": "Kệ Sách Phòng Đọc",
      "category": "basic",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2315_Furn_1103shouna_yuedushishujia_b.webp"
    },
    {
      "id": "reading-room-small-bookcase",
      "name": "Reading Room Small Bookcase",
      "viName": "Tủ Sách Nhỏ Phòng Đọc",
      "category": "basic",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2316_Furn_1103shouna_yuedushixiaoshugui_b.webp"
    },
    {
      "id": "reading-room-large-bookcase",
      "name": "Reading Room Large Bookcase",
      "viName": "Tủ Sách Lớn Phòng Đọc",
      "category": "basic",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2317_Furn_1103shouna_yuedushidashugui_b.webp"
    },
    {
      "id": "reading-room-book-stack",
      "name": "Reading Room Book Stack",
      "viName": "Chồng Sách Phòng Đọc",
      "category": "decor",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2318_Furn_1606dimian_yuedushishudui_b.webp"
    },
    {
      "id": "reading-room-notebook",
      "name": "Reading Room Notebook",
      "viName": "Sổ Tay Phòng Đọc",
      "category": "decor",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2319_Furn_1605zhuomian_yuedushibijiben_b.webp"
    },
    {
      "id": "reading-room-desk-clock",
      "name": "Reading Room Desk Clock",
      "viName": "Đồng Hồ Nhỏ Để Bàn Phòng Đọc",
      "category": "functional",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2320_Furn_1301dianqi_yuedushizhuoshangxiaozhong_b.webp"
    },
    {
      "id": "reading-room-bookends",
      "name": "Reading Room Bookends",
      "viName": "Chặn Sách Để Bàn Phòng Đọc",
      "category": "basic",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2321_Furn_1605zhuomian_yuedushizhuoshangshuli_b.webp"
    },
    {
      "id": "reading-room-desk",
      "name": "Reading Room Desk",
      "viName": "Bàn Tự Học Phòng Đọc",
      "category": "basic",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2322_Furn_1103shouna_yuedushishounajia_b.webp"
    },
    {
      "id": "reading-room-lounge-chair",
      "name": "Reading Room Lounge Chair",
      "viName": "Ghế Thư Giãn Phòng Đọc",
      "category": "basic",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2323_Furn_1102zuoyi_yuedushixiuxianyi_b.webp"
    },
    {
      "id": "reading-room-locker-unit",
      "name": "Reading Room Locker Unit",
      "viName": "Tủ Cất Trữ Phòng Đọc",
      "category": "basic",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2324_Furn_1103shouna_yuedushichuwugui_b.webp"
    },
    {
      "id": "reading-room-wall",
      "name": "Reading Room Wall",
      "viName": "Tường Phòng Đọc",
      "category": "fixtures",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2325_Furn_1202bizhi_yuedushiqiangban_b.webp"
    },
    {
      "id": "reading-room-flooring",
      "name": "Reading Room Flooring",
      "viName": "Sàn Phòng Đọc",
      "category": "fixtures",
      "setTheme": {
        "game": "Reading Room",
        "value": "Reading Room"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2326_Furn_1203diban_yuedushidiban_b.webp"
    },
    {
      "id": "art-studio-desk",
      "name": "Art Studio Desk",
      "viName": "Bàn Sách Phòng Vẽ",
      "category": "basic",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2327_Furn_1103shouna_huashishuzhuo_b.webp"
    },
    {
      "id": "art-studio-ceiling-light",
      "name": "Art Studio Ceiling Light",
      "viName": "Đèn Trần Phòng Vẽ",
      "category": "functional",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2328_Furn_1302zhaoming_huashidingdeng_b.webp"
    },
    {
      "id": "art-studio-greenery-wall-decor",
      "name": "Art Studio Greenery Wall Decor",
      "viName": "Treo Tường Sắc Xanh Phòng Vẽ",
      "category": "decor",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2329_Furn_1502bigua_huashilvyibigua_b.webp"
    },
    {
      "id": "art-studio-wall-organizer",
      "name": "Art Studio Wall Organizer",
      "viName": "Kệ Treo Tường Trữ Đồ Phòng Vẽ",
      "category": "basic",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2330_Furn_1502bigua_huashishounabigua_b.webp"
    },
    {
      "id": "art-studio-landscape-easel",
      "name": "Art Studio Landscape Easel",
      "viName": "Giá Vẽ Phong Cảnh Phòng Vẽ",
      "category": "decor",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2331_Furn_1606dimian_huashifengguanghuajia_b.webp"
    },
    {
      "id": "art-studio-palette",
      "name": "Art Studio Palette",
      "viName": "Bảng Pha Màu Phòng Vẽ",
      "category": "decor",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2332_Furn_1605zhuomian_huashitiaosepan_b.webp"
    },
    {
      "id": "art-studio-doodle-board",
      "name": "Art Studio Doodle Board",
      "viName": "Bảng Vẽ Graffiti Phòng Vẽ",
      "category": "decor",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2333_Furn_1606dimian_huashituyaban_b.webp"
    },
    {
      "id": "art-studio-paint-jar-set",
      "name": "Art Studio Paint Jar Set",
      "viName": "Bộ Lọ Màu Phòng Vẽ",
      "category": "decor",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2334_Furn_1605zhuomian_huashiyanliaoguanzu_b.webp"
    },
    {
      "id": "art-studio-storage-cart",
      "name": "Art Studio Storage Cart",
      "viName": "Xe Đẩy Đựng Đồ Phòng Vẽ",
      "category": "basic",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2335_Furn_1103shouna_huashishounaxiaotuiche_b.webp"
    },
    {
      "id": "art-studio-fabric-chair",
      "name": "Art Studio Fabric Chair",
      "viName": "Ghế Vải Phòng Vẽ",
      "category": "basic",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2336_Furn_1102zuoyi_huashibuyi_b.webp"
    },
    {
      "id": "art-studio-focus-wallpaper",
      "name": "Art Studio Focus Wallpaper",
      "viName": "Giấy Dán Tường Tập Trung Phòng Vẽ",
      "category": "fixtures",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2337_Furn_1202bizhi_haushizhuanzhubizhi_b.webp"
    },
    {
      "id": "art-studio-focus-flooring",
      "name": "Art Studio Focus Flooring",
      "viName": "Sàn Tập Trung Phòng Vẽ",
      "category": "fixtures",
      "setTheme": {
        "game": "Art Studio",
        "value": "Art Studio"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2338_Furn_1203diban_haushizhuanzhudiban_b.webp"
    },
    {
      "id": "street-info-board",
      "name": "Street Info Board",
      "viName": "Bảng Thông Tin Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2339_Furn_1606dimian_jietouxinxipai_b.webp"
    },
    {
      "id": "street-trash-bags",
      "name": "Street Trash Bags",
      "viName": "Túi Rác Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2340_Furn_1606dimian_jietoulajidai_b.webp"
    },
    {
      "id": "street-vending-machine",
      "name": "Street Vending Machine",
      "viName": "Máy Bán Hàng Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2341_Furn_1606dimian_jietoufanmaiji_b.webp"
    },
    {
      "id": "street-mailbox",
      "name": "Street Mailbox",
      "viName": "Hộp Thư Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2342_Furn_1606dimian_jietouyouxiang_b.webp"
    },
    {
      "id": "street-public-seating",
      "name": "Street Public Seating",
      "viName": "Ghế Công Cộng Đường Phố",
      "category": "basic",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2343_Furn_1102zuoyi_jietougonggongzuoyi_b.webp"
    },
    {
      "id": "street-shrub-planter",
      "name": "Street Shrub Planter",
      "viName": "Bồn Cây Bụi Đường Phố",
      "category": "greenery",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2344_Furn_1601lvzhi_jietouguanmuxiang_b.webp"
    },
    {
      "id": "street-cardboard-box",
      "name": "Street Cardboard Box",
      "viName": "Thùng Carton Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2345_Furn_1103shouna_jietouzhixiang_b.webp"
    },
    {
      "id": "street-signpost",
      "name": "Street Signpost",
      "viName": "Biển Báo Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2346_Furn_1606dimian_jietoulupai_b.webp"
    },
    {
      "id": "street-dumpster",
      "name": "Street Dumpster",
      "viName": "Thùng Rác Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2347_Furn_1403lajitong_jietoulajixiang_b.webp"
    },
    {
      "id": "street-ac-unit",
      "name": "Street AC Unit",
      "viName": "Cục Nóng Máy Điều Hòa Đường Phố",
      "category": "functional",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2348_Furn_1301dianqi_jietoukongtiaowaiji_b.webp"
    },
    {
      "id": "street-leaf-pile",
      "name": "Street Leaf Pile",
      "viName": "Đống Lá Rụng Đường Phố",
      "category": "decor",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2349_Furn_1601lvzhi_jietouluoyedui_b.webp"
    },
    {
      "id": "street-potted-plant",
      "name": "Street Potted Plant",
      "viName": "Chậu Cây Đường Phố",
      "category": "greenery",
      "setTheme": {
        "game": "Street",
        "value": "Street"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2350_Furn_1601lvzhi_jietoupenzai_b.webp"
    },
    {
      "id": "slippery-floor-sign",
      "name": "Slippery Floor Sign",
      "viName": "Biển Cảnh Báo Trơn Trượt",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2351_Furn_1606dimian_xiaoxindihuajingshipai_b.webp"
    },
    {
      "id": "construction-wheelbarrow",
      "name": "Construction Wheelbarrow",
      "viName": "Xe Đẩy Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2352_Furn_1606dimian_shigongshoutuiche_b.webp"
    },
    {
      "id": "construction-barrier",
      "name": "Construction Barrier",
      "viName": "Hàng Rào Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2353_Furn_1606dimian_shigongweilan_b.webp"
    },
    {
      "id": "construction-planks",
      "name": "Construction Planks",
      "viName": "Tấm Ván Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2354_Furn_1606dimian_shigongbancai_b.webp"
    },
    {
      "id": "construction-sand-pile",
      "name": "Construction Sand Pile",
      "viName": "Đống Cát Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2355_Furn_1606dimian_shigongshadui_b.webp"
    },
    {
      "id": "construction-bucket",
      "name": "Construction Bucket",
      "viName": "Thùng Sắt Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2356_Furn_1606dimian_shigongtietong_b.webp"
    },
    {
      "id": "construction-paint-roller",
      "name": "Construction Paint Roller",
      "viName": "Con Lăn Sơn Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2357_Furn_1606dimian_shigongguntongshua_b.webp"
    },
    {
      "id": "construction-plastering-kit",
      "name": "Construction Plastering Kit",
      "viName": "Công Cụ Quét Sơn Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2358_Furn_1606dimian_shigongfenshuagongju_b.webp"
    },
    {
      "id": "construction-step-stool",
      "name": "Construction Step Stool",
      "viName": "Ghế Đẩu Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2359_Furn_1606dimian_shigongjiaotadeng_b.webp"
    },
    {
      "id": "construction-brick-pile",
      "name": "Construction Brick Pile",
      "viName": "Đống Gạch Ốp Tường Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2360_Furn_1606dimian_shigongqiangzhuandui_b.webp"
    },
    {
      "id": "construction-material-pile",
      "name": "Construction Material Pile",
      "viName": "Đống Nguyên Liệu Công Trình",
      "category": "functional",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2361_Furn_1606dimian_shigongcailiaodui_b.webp"
    },
    {
      "id": "construction-rack",
      "name": "Construction Rack",
      "viName": "Kệ Đồ Công Trình",
      "category": "basic",
      "setTheme": {
        "game": "Construction Site",
        "value": "Construction Site"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2362_Furn_1103shouna_shigongzhiwujia_b.webp"
    },
    {
      "id": "pure-life-toilet-paper-stack",
      "name": "Pure Life Toilet Paper Stack",
      "viName": "Chồng Giấy Cuộn Cuộc Sống Trong Lành",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2363_Furn_1605zhuomian_jingshenghuojuanzhidui_b.webp"
    },
    {
      "id": "plunger",
      "name": "Plunger",
      "viName": "Cây Thông Tắc Nhỏ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2364_Furn_1606dimian_jingshenghuoshutongxiaochuai_b.webp"
    },
    {
      "id": "heavenly-scent-diffuser",
      "name": "Heavenly Scent Diffuser",
      "viName": "Tinh Dầu Thơm Khắp Phòng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2365_Furn_1605zhuomian_jingshenghuojingyouxiangxun_b.webp"
    },
    {
      "id": "messy-clothes-pile",
      "name": "Messy Clothes Pile",
      "viName": "Đống Quần Áo Lộn Xộn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2366_Furn_1606dimian_jingshenghuoyiwudui_b.webp"
    },
    {
      "id": "wicker-laundry-basket",
      "name": "Wicker Laundry Basket",
      "viName": "Giỏ Đựng Quần Áo Bẩn Mây Đan",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2367_Furn_1606dimian_jingshenghuozangyilou_b.webp"
    },
    {
      "id": "simple-soap-dish",
      "name": "Simple Soap Dish",
      "viName": "Hộp Xà Phòng Đơn Giản",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2368_Furn_1605zhuomian_jingshenghuofeizaohe_b.webp"
    },
    {
      "id": "laundry-basin",
      "name": "Laundry Basin",
      "viName": "Chậu Giặt",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2369_Furn_1606dimian_jingshenghuoxiyipen_b.webp"
    },
    {
      "id": "wooden-ironing-board",
      "name": "Wooden Ironing Board",
      "viName": "Bàn Để Ủi Quần Áo Bằng Gỗ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2370_Furn_1606dimian_jingshenghuoyunyiban_b.webp"
    },
    {
      "id": "lint-roller",
      "name": "Lint Roller",
      "viName": "Cây Lăn Dính Lông",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2371_Furn_1605zhuomian_jingshenghuozhanmaoqi_b.webp"
    },
    {
      "id": "heavy-duty-cleaner",
      "name": "Heavy-Duty Cleaner",
      "viName": "Dung Dịch Tẩy Rửa Mạnh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2372_Furn_1605zhuomian_jingshenghuoqingjieji_b.webp"
    },
    {
      "id": "bucket-cloth-set",
      "name": "Bucket & Cloth Set",
      "viName": "Bộ Khăn Và Xô Nước",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2373_Furn_1606dimian_jingshenghuoshuitong_b.webp"
    },
    {
      "id": "broom-dustpan-set",
      "name": "Broom & Dustpan Set",
      "viName": "Bộ Chổi Và Ky Hốt Rác",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2374_Furn_1606dimian_jingshenghuosaoba_b.webp"
    },
    {
      "id": "supermarket-freezer",
      "name": "Supermarket Freezer",
      "viName": "Tủ Đông Siêu Thị",
      "category": "functional",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2375_Furn_1103shouna_chaoshibinggui_b.webp"
    },
    {
      "id": "supermarket-beverage-cooler",
      "name": "Supermarket Beverage Cooler",
      "viName": "Tủ Đồ Uống Siêu Thị",
      "category": "basic",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2376_Furn_1103shouna_chaoshiyinliaogui_b.webp"
    },
    {
      "id": "supermarket-shelf",
      "name": "Supermarket Shelf",
      "viName": "Kệ Hàng Siêu Thị",
      "category": "basic",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2377_Furn_1103shouna_chaoshihuojia_b.webp"
    },
    {
      "id": "supermarket-hanging-banner",
      "name": "Supermarket Hanging Banner",
      "viName": "Cờ Treo Quảng Cáo Siêu Thị",
      "category": "fixtures",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2378_Furn_1501dinggua_chaoshiguanggaodiaoqi_b.webp"
    },
    {
      "id": "supermarket-checkout-counter",
      "name": "Supermarket Checkout Counter",
      "viName": "Quầy Hàng Siêu Thị",
      "category": "basic",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2379_Furn_1103shouna_chaoshiguitai_b.webp"
    },
    {
      "id": "supermarket-cash-register",
      "name": "Supermarket Cash Register",
      "viName": "Máy Tính Tiền Siêu Thị",
      "category": "functional",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2380_Furn_1605zhuomian_chaoshishouyinji_b.webp"
    },
    {
      "id": "supermarket-basket-stand",
      "name": "Supermarket Basket Stand",
      "viName": "Kệ Để Giỏ Hàng Siêu Thị",
      "category": "basic",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2381_Furn_1103shouna_chaoshigouwulanjia_b.webp"
    },
    {
      "id": "supermarket-self-checkout-machine",
      "name": "Supermarket Self-Checkout Machine",
      "viName": "Máy Thanh Toán Tự Động Siêu Thị",
      "category": "functional",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2382_Furn_1606dimian_chaoshizizhujiezhangji_b.webp"
    },
    {
      "id": "supermarket-shopping-cart",
      "name": "Supermarket Shopping Cart",
      "viName": "Xe Đẩy Siêu Thị",
      "category": "decor",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2383_Furn_1606dimian_chaoshigouwushoutuiche_b.webp"
    },
    {
      "id": "supermarket-security-gate",
      "name": "Supermarket Security Gate",
      "viName": "Cửa Cảm Ứng Siêu Thị",
      "category": "functional",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2384_Furn_1606dimian_chaoshiganyingmenjin_b.webp"
    },
    {
      "id": "supermarket-checkered-wall",
      "name": "Supermarket Checkered Wall",
      "viName": "Gạch Tường Ô Vuông Siêu Thị",
      "category": "fixtures",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2385_Furn_1202bizhi_chaoshifanggeqiangzhuan_b.webp"
    },
    {
      "id": "supermarket-checkered-flooring",
      "name": "Supermarket Checkered Flooring",
      "viName": "Sàn Ô Vuông Siêu Thị",
      "category": "fixtures",
      "setTheme": {
        "game": "Supermarket",
        "value": "Supermarket"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2386_Furn_1203diban_chaoshifanggediban_b.webp"
    },
    {
      "id": "greenhouse-monstera",
      "name": "Greenhouse Monstera",
      "viName": "Monstera Nhà Kính",
      "category": "greenery",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2387_Furn_1601lvzhi_wenshiguibeizhu_b.webp"
    },
    {
      "id": "greenhouse-heat-lamp",
      "name": "Greenhouse Heat Lamp",
      "viName": "Đèn Sưởi Nhà Kính",
      "category": "functional",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2388_Furn_1302zhaoming_wenshinuandeng_b.webp"
    },
    {
      "id": "greenhouse-wall-decor-i",
      "name": "Greenhouse Wall Decor I",
      "viName": "Đồ Treo Tường Nhà Kính 1",
      "category": "greenery",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2389_Furn_1502bigua_wenshibiguayihao_b.webp"
    },
    {
      "id": "greenhouse-growing-bench",
      "name": "Greenhouse Growing Bench",
      "viName": "Kệ Ươm Cây Nhà Kính",
      "category": "decor",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2390_Furn_1601lvzhi_wenshiyumiaojia_b.webp"
    },
    {
      "id": "greenhouse-grow-bed",
      "name": "Greenhouse Grow Bed",
      "viName": "Kệ Trồng Cây Nhà Kính",
      "category": "decor",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2391_Furn_1601lvzhi_wenshizhongzhijia_b.webp"
    },
    {
      "id": "greenhouse-potting-bench",
      "name": "Greenhouse Potting Bench",
      "viName": "Bàn Công Cụ Nhà Kính",
      "category": "basic",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2392_Furn_1103shouna_wenshigongjuzhuo_b.webp"
    },
    {
      "id": "greenhouse-watering-can",
      "name": "Greenhouse Watering Can",
      "viName": "Bình Tưới Nhà Kính",
      "category": "functional",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2393_Furn_1605zhuomian_wenshijiaoshuihu_b.webp"
    },
    {
      "id": "greenhouse-planter-box",
      "name": "Greenhouse Planter Box",
      "viName": "Thùng Trồng Cây Nhà Kính",
      "category": "decor",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2394_Furn_1103shouna_wenshizhongzhixiang_b.webp"
    },
    {
      "id": "greenhouse-potting-soil-bags",
      "name": "Greenhouse Potting Soil Bags",
      "viName": "Túi Đất Dinh Dưỡng Nhà Kính",
      "category": "decor",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2395_Furn_1606dimian_wenshiyingyangtudai_b.webp"
    },
    {
      "id": "greenhouse-wall-decor-2",
      "name": "Greenhouse Wall Decor #2",
      "viName": "Đồ Treo Tường Nhà Kính 2",
      "category": "greenery",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2396_Furn_1502bigua_wenshibiguaerhao_b.webp"
    },
    {
      "id": "greenhouse-shelf",
      "name": "Greenhouse Shelf",
      "viName": "Kệ Để Đồ Nhà Kính",
      "category": "basic",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2397_Furn_1601lvzhi_wenshizhiwujia_b.webp"
    },
    {
      "id": "greenhouse-plant-stand",
      "name": "Greenhouse Plant Stand",
      "viName": "Kệ Chậu Cây Nhà Kính",
      "category": "basic",
      "setTheme": {
        "game": "Greenhouse",
        "value": "Greenhouse"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2398_Furn_1601lvzhi_wenshipenzaijia_b.webp"
    },
    {
      "id": "night-market-food-cart",
      "name": "Night Market Food Cart",
      "viName": "Xe Ẩm Thực Chợ Đêm",
      "category": "basic",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2399_Furn_1606dimian_yeshimeishichetan_b.webp"
    },
    {
      "id": "night-market-pole-banner",
      "name": "Night Market Pole Banner",
      "viName": "Cờ Đường Phố Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2400_Furn_1606dimian_yeshixingdaoqi_b.webp"
    },
    {
      "id": "night-market-folding-chair",
      "name": "Night Market Folding Chair",
      "viName": "Ghế Xếp Chợ Đêm",
      "category": "basic",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2401_Furn_1102zuoyi_yeshizhedieyi_b.webp"
    },
    {
      "id": "night-market-chair",
      "name": "Night Market Chair",
      "viName": "Ghế Chợ Đêm",
      "category": "basic",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2402_Furn_1102zuoyi_yeshiyizi_b.webp"
    },
    {
      "id": "night-market-folding-table",
      "name": "Night Market Folding Table",
      "viName": "Bàn Vuông Gấp Gọn Chợ Đêm",
      "category": "basic",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2403_Furn_1103shouna_yeshizhediefangzhuo_b.webp"
    },
    {
      "id": "night-market-condiment-bar",
      "name": "Night Market Condiment Bar",
      "viName": "Quầy Gia Vị Thơm Ngon Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2404_Furn_1605zhuomian_yeshimeiweixiaoliaotai_b.webp"
    },
    {
      "id": "night-market-drink-set",
      "name": "Night Market Drink Set",
      "viName": "Set Đồ Uống Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2405_Furn_1605zhuomian_yeshiyinliaozu_b.webp"
    },
    {
      "id": "night-market-seasoning-jars",
      "name": "Night Market Seasoning Jars",
      "viName": "Hũ Gia Vị Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2406_Furn_1605zhuomian_yeshitiaoweiguan_b.webp"
    },
    {
      "id": "night-market-paper-bowls",
      "name": "Night Market Paper Bowls",
      "viName": "Chén Giấy Ăn Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2407_Furn_1605zhuomian_yeshimeishizhiwan_b.webp"
    },
    {
      "id": "night-market-gas-cylinder",
      "name": "Night Market Gas Cylinder",
      "viName": "Bình Gas Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2408_Furn_1606dimian_yeshimeiqiguan_b.webp"
    },
    {
      "id": "night-market-lightbox-sign",
      "name": "Night Market Lightbox Sign",
      "viName": "Hộp Đèn Biển Hiệu Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2409_Furn_1606dimian_yeshizhaopaidengxiang_b.webp"
    },
    {
      "id": "night-market-takeout-box",
      "name": "Night Market Takeout Box",
      "viName": "Hộp Đóng Gói Chợ Đêm",
      "category": "decor",
      "setTheme": {
        "game": "Night Market",
        "value": "Night Market"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2410_Furn_1605zhuomian_yehsidabaohe_b.webp"
    },
    {
      "id": "snowlit-plum-hot-spring",
      "name": "Snowlit Plum Hot Spring",
      "viName": "Hồ Suối Nóng Tuyết Ngự Mai",
      "category": "outdoor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2411_Furn_1606dimian_zhaoxueximeiwenquanchi_b.webp"
    },
    {
      "id": "winter-plum-miniature-landscape",
      "name": "Winter Plum Miniature Landscape",
      "viName": "Chậu Cây Mai Lạnh Chẳng Hay",
      "category": "greenery",
      "setTheme": {
        "game": "Winter Plum",
        "value": "Winter Plum"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2412_Furn_1601lvzhi_buzhihanmeipenjing_b.webp"
    },
    {
      "id": "winter-plum-crane-incense-burner",
      "name": "Winter Plum Crane Incense Burner",
      "viName": "Lư Hương Hạc Mai Lạnh Chẳng Hay",
      "category": "decor",
      "setTheme": {
        "game": "Winter Plum",
        "value": "Winter Plum"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2413_Furn_1606dimian_buzhihanmeihexianglu_b.webp"
    },
    {
      "id": "winter-plum-floor-cushion",
      "name": "Winter Plum Floor Cushion",
      "viName": "Bồ Đoàn Mai Lạnh Chẳng Hay",
      "category": "basic",
      "setTheme": {
        "game": "Winter Plum",
        "value": "Winter Plum"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2414_Furn_1102zuoyi_buzhihanmeiputuan_b.webp"
    },
    {
      "id": "winter-plum-bath-towel-rack",
      "name": "Winter Plum Bath Towel Rack",
      "viName": "Giá Khăn Mai Lạnh Chẳng Hay",
      "category": "basic",
      "setTheme": {
        "game": "Winter Plum",
        "value": "Winter Plum"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2415_Furn_1606dimian_buzhihanmeiyujinjia_b.webp"
    },
    {
      "id": "winter-plum-desk",
      "name": "Winter Plum Desk",
      "viName": "Bàn Nhỏ Mai Lạnh Chẳng Hay",
      "category": "basic",
      "setTheme": {
        "game": "Winter Plum",
        "value": "Winter Plum"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2416_Furn_1103shouna_buzhihanmeianji_b.webp"
    },
    {
      "id": "crane-of-longevity-calligraphy-set",
      "name": "Crane of Longevity Calligraphy Set",
      "viName": "Bộ Thư Pháp Hạc Trường Sinh",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2417_Furn_1605zhuomian_buzhihanmeishufazu_b.webp"
    },
    {
      "id": "winter-plum-bathtub",
      "name": "Winter Plum Bathtub",
      "viName": "Thùng Tắm Mai Lạnh Chẳng Hay",
      "category": "functional",
      "setTheme": {
        "game": "Winter Plum",
        "value": "Winter Plum"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2418_Furn_1304qingjie_buzhihanmeiyupen_b.webp"
    },
    {
      "id": "winter-plum-wall",
      "name": "Winter Plum Wall",
      "viName": "Tường Mai Lạnh Chẳng Hay",
      "category": "fixtures",
      "setTheme": {
        "game": "Winter Plum",
        "value": "Winter Plum"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2419_Furn_1202bizhi_buzhihanmeiqiangban_b.webp"
    },
    {
      "id": "photo-horror-movie-night",
      "name": "Photo: Horror Movie Night",
      "viName": "Ảnh Đêm Phim Kinh Dị",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2420_Furn_1502bigua_kongbudianyingyexiangpian_b.webp"
    },
    {
      "id": "photo-rooftop-standoff",
      "name": "Photo: Rooftop Standoff",
      "viName": "Ảnh Đối Đầu Trên Mái Nhà",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2421_Furn_1502bigua_wudingduizhixiangpian_b.webp"
    },
    {
      "id": "photo-dashing-wanted-poster",
      "name": "Photo: Dashing Wanted Poster",
      "viName": "Ảnh Lệnh Truy Nã Điển Trai",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2422_Furn_1502bigua_xuanshanglingxiangpian_b.webp"
    },
    {
      "id": "photo-who-s-smashing-the-vat",
      "name": "Photo: Who's Smashing the Vat?",
      "viName": "Ảnh Ai Đang Đập Chum Thế",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2423_Furn_1502bigua_shuizaizagangxiangpian_b.webp"
    },
    {
      "id": "photo-late-night-puppy-hat",
      "name": "Photo: Late-Night Puppy Hat",
      "viName": "Ảnh Đêm Khuya Đội Mũ Cún",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2424_Furn_1502bigua_xiaogoumaoshenyexiangpian_b.webp"
    },
    {
      "id": "photo-dusk-cloudherder",
      "name": "Photo: Dusk Cloudherder",
      "viName": "Ảnh Hoàng Hôn Mây Lững Lờ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2425_Furn_1502bigua_huanghunmuliuyunxiangpian_b.webp"
    },
    {
      "id": "fluffy-yeti",
      "name": "Fluffy Yeti",
      "viName": "Quái Tuyết Bông Xù Nhỏ",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2427_Furn_1605zhuomian_rongrongxiaoxueguai_b.webp"
    },
    {
      "id": "fluffy-yeti-standee",
      "name": "Fluffy Yeti Standee",
      "viName": "Bảng Chụp Ảnh Quái Tuyết Bông Xù",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2428_Furn_1606dimian_rongrongxueguaiheyingban_b.webp"
    },
    {
      "id": "fluffy-snowdrift-wall",
      "name": "Fluffy Snowdrift Wall",
      "viName": "Tường Bao Bọc Đồi Tuyết Bông Xù",
      "category": "outdoor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2429_Furn_1802zhalan_rongrongxueqiuweiqiang_b.webp"
    },
    {
      "id": "fluffy-snowdrift-lantern",
      "name": "Fluffy Snowdrift Lantern",
      "viName": "Đèn Nến Đồi Tuyết Bông Xù",
      "category": "functional",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2430_Furn_1302zhaoming_rongrongxueqiuzhudeng_b.webp"
    },
    {
      "id": "fluffy-snowdrift-arch",
      "name": "Fluffy Snowdrift Arch",
      "viName": "Cổng Vòm Đồi Tuyết Bông Xù",
      "category": "outdoor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2431_Furn_1606dimian_rongrongxueqiaogongmen_b.webp"
    },
    {
      "id": "fluffy-snowdrift-pine",
      "name": "Fluffy Snowdrift Pine",
      "viName": "Cây Thông Đồi Tuyết Bông Xù",
      "category": "greenery",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2432_Furn_1601lvzhi_rongrongxueqiusongshu_b.webp"
    },
    {
      "id": "fluffy-snowdrift-fountain",
      "name": "Fluffy Snowdrift Fountain",
      "viName": "Đài Phun Nước Đồi Tuyết Bông Xù",
      "category": "outdoor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2433_Furn_1606dimian_rongrongxueqiupenquan_b.webp"
    },
    {
      "id": "fluffy-snow-funguys",
      "name": "Fluffy Snow Funguys",
      "viName": "Nấm Tuyết Bông Xù",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2434_Furn_1606dimian_rongrongxueqiugugu_b.webp"
    },
    {
      "id": "fluffy-snow-ducky",
      "name": "Fluffy Snow Ducky",
      "viName": "Vịt Tuyết Bông Xù",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2435_Furn_1605zhuomian_rongrongxueqiugaga_b.webp"
    },
    {
      "id": "fluffy-snow-birdies",
      "name": "Fluffy Snow Birdies",
      "viName": "Chim Tuyết Bông Xù",
      "category": "decor",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2436_Furn_1605zhuomian_rongrongxueqiujiujiu_b.webp"
    },
    {
      "id": "fluffy-sled",
      "name": "Fluffy Sled",
      "viName": "Ghế Chân Quỳ Bông Xù",
      "category": "basic",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2437_Furn_1102zuoyi_rongrongxueqiaoyi_b.webp"
    },
    {
      "id": "fluffy-snowdrift-flooring",
      "name": "Fluffy Snowdrift Flooring",
      "viName": "Sàn Đồi Tuyết Bông Xù",
      "category": "fixtures",
      "setTheme": {
        "game": "Fluffy Snowdrift",
        "value": "Fluffy Snowdrift"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2438_Furn_1203diban_rongrongxueqiudiban_b.webp"
    },
    {
      "id": "starry-surprise-stocking",
      "name": "Starry Surprise Stocking",
      "viName": "Vớ Đổi Quà Tinh Tú Treo Tường",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2439_Furn_1502bigua_xinglijiaohuanwabigua_b.webp"
    },
    {
      "id": "starry-surprise-snow-globe",
      "name": "Starry Surprise Snow Globe",
      "viName": "Cầu Tuyết Quà Tinh Tú",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2440_Furn_1605zhuomian_xinglixuemanqiu_b.webp"
    },
    {
      "id": "colorful-balloon-set-1",
      "name": "Colorful Balloon Set #1",
      "viName": "Bộ Bóng Bay Sắc Màu 1",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2451_Furn_1606dimian_binfenqiqiuzuyihao_b.webp"
    },
    {
      "id": "colorful-balloon-set-2",
      "name": "Colorful Balloon Set #2",
      "viName": "Bộ Bóng Bay Sắc Màu 2",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2452_Furn_1606dimian_jingxiliwuheerhao_b.webp"
    },
    {
      "id": "surprise-gift-box-1",
      "name": "Surprise Gift Box #1",
      "viName": "Hộp Quà Bất Ngờ 1",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2453_Furn_1606dimian_jingxiliwuheyihao_b.webp"
    },
    {
      "id": "surprise-gift-box-2",
      "name": "Surprise Gift Box #2",
      "viName": "Hộp Quà Bất Ngờ 2",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2454_Furn_1606dimian_jingxiliwuheerhao_b.webp"
    },
    {
      "id": "sparkling-moment-wall-decor",
      "name": "Sparkling Moment Wall Decor",
      "viName": "Treo Tường Khoảnh Khắc Tỏa Sáng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2455_Furn_1502bigua_shanyaoshikebigua_b.webp"
    },
    {
      "id": "memory-candleholder",
      "name": "Memory Candleholder",
      "viName": "Chân Nến Ký Ức",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2456_Furn_1302zhaoming_jiyizhuguangdengtai_b.webp"
    },
    {
      "id": "straight-ahead-sign",
      "name": "Straight Ahead Sign",
      "viName": "Biển Báo Đi Thẳng",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2458_Furn_1606dimian_zhixinglupai_b.webp"
    },
    {
      "id": "left-turn-sign",
      "name": "Left Turn Sign",
      "viName": "Biển Báo Rẽ Trái",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2459_Furn_1606dimian_zuozhuanlupai_b.webp"
    },
    {
      "id": "right-turn-sign",
      "name": "Right Turn Sign",
      "viName": "Biển Báo Rẽ Phải",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2460_Furn_1606dimian_youzhuanlupai_b.webp"
    },
    {
      "id": "u-turn-sign",
      "name": "U-Turn Sign",
      "viName": "Biển Báo Quay Đầu",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2461_Furn_1606dimian_diaotoulupai_b.webp"
    },
    {
      "id": "this-way-sign",
      "name": "This Way Sign",
      "viName": "Biển Báo Xin Đi Lối Này",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2462_Furn_1606dimian_qingzouzhelilupai_b.webp"
    },
    {
      "id": "no-pedestrians-sign",
      "name": "No Pedestrians Sign",
      "viName": "Biển Báo Cấm Người Đi Bộ",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2463_Furn_1606dimian_jinzhirenxinglupai_b.webp"
    },
    {
      "id": "no-boating-sign",
      "name": "No Boating Sign",
      "viName": "Biển Báo Cấm Tàu Thuyền",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2464_Furn_1606dimian_jinzhixingchuanlupai_b.webp"
    },
    {
      "id": "no-picking-sign",
      "name": "No Picking Sign",
      "viName": "Biển Báo Cấm Hái",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2465_Furn_1606dimian_jinzhicaizhailupai_b.webp"
    },
    {
      "id": "no-howling-sign",
      "name": "No Howling Sign",
      "viName": "Biển Báo Cấm Hú",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2466_Furn_1606dimian_jinzhihaojiaolupai_b.webp"
    },
    {
      "id": "no-archiboo-sign",
      "name": "No Archiboo Sign",
      "viName": "Biển Báo Cấm Archiboo",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2467_Furn_1606dimian_jinzhiaqibaolupai_b.webp"
    },
    {
      "id": "stay-alert-sign",
      "name": "Stay Alert Sign",
      "viName": "Biển Báo Giữ Cảnh Giác",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2468_Furn_1606dimian_baochijingjuelupai_b.webp"
    },
    {
      "id": "flame-warning-sign",
      "name": "Flame Warning Sign",
      "viName": "Biển Báo Cẩn Thận Lửa",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2469_Furn_1606dimian_xiaoxinhuoyanlupai_b.webp"
    },
    {
      "id": "lightning-warning-sign",
      "name": "Lightning Warning Sign",
      "viName": "Biển Báo Cẩn Thận Sấm Sét",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2470_Furn_1606dimian_xiaoxinleidianlupai_b.webp"
    },
    {
      "id": "collision-warning-sign",
      "name": "Collision Warning Sign",
      "viName": "Biển Báo Cẩn Thận Va Chạm",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2471_Furn_1606dimian_xiaoxinpengzhaunglupai_b.webp"
    },
    {
      "id": "archiboo-warning-sign",
      "name": "Archiboo Warning Sign",
      "viName": "Biển Báo Cẩn Thận Archiboo",
      "category": "decor",
      "setTheme": {
        "game": "Route Signs",
        "value": "Route Signs"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2472_Furn_1606dimian_xiaoxinaqibaolupai_b.webp"
    },
    {
      "id": "plumerest-hanging-chair",
      "name": "Plumerest Hanging Chair",
      "viName": "Ghế Treo Lông Vũ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2473_Furn_1102zuoyi_yuxidiaoyi_b.webp"
    },
    {
      "id": "pink-bunny-bean-bag",
      "name": "Pink Bunny Bean Bag",
      "viName": "Sofa Lười Thỏ Hồng",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2474_Furn_1102zuoyi_fentulanrenshafa_b.webp"
    },
    {
      "id": "pinecone-rug",
      "name": "Pinecone Rug",
      "viName": "Thảm Quả Thông",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2475_Furn_1402ditan_songguoditan_b.webp"
    },
    {
      "id": "bygone-age-scented-candle",
      "name": "Bygone Age Scented Candle",
      "viName": "Hương Thơm Thời Không Xa Xôi",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2476_Furn_1605zhuomian_yaoyuanshikongxiangxun_b.webp"
    },
    {
      "id": "coo-cheep-standing-microphone",
      "name": "Coo-Cheep Standing Microphone",
      "viName": "Micro Đứng Coopip",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2477_Furn_1606dimian_gujilishimaikefeng_b.webp"
    },
    {
      "id": "10-in-1-tool-rack",
      "name": "10-in-1 Tool Rack",
      "viName": "Giá Công Cụ 10 Trong 1",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2478_Furn_1502bigua_shiheyigongjujia_b.webp"
    },
    {
      "id": "pitchside-barrier",
      "name": "Pitchside Barrier",
      "viName": "Rào Chắn Ven Sân Cỏ",
      "category": "decor",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2479_Furn_1606dimian_lvyinchangbianweidang_b.webp"
    },
    {
      "id": "green-pitch-soccer-ball",
      "name": "Green Pitch Soccer Ball",
      "viName": "Bóng Đá Sân Bóng Cỏ Xanh",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2480_Furn_1701yule_lvyinqiuchangzuqiu_b.webp"
    },
    {
      "id": "green-pitch-scoreboard",
      "name": "Green Pitch Scoreboard",
      "viName": "Bảng Điểm Sân Bóng Cỏ Xanh",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2481_Furn_1605zhuomian_lvyinqiuchangjifenban_b.webp"
    },
    {
      "id": "green-pitch-podium-no-3",
      "name": "Green Pitch Podium No. 3",
      "viName": "Bục Nhận Thưởng Số 3 Sân Cỏ",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2482_Furn_1606dimian_lvyin3haolingjiangtai_b.webp"
    },
    {
      "id": "green-pitch-podium-no-2",
      "name": "Green Pitch Podium No. 2",
      "viName": "Bục Nhận Thưởng Số 2 Sân Cỏ",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2483_Furn_1606dimian_lvyin2haolingjiangtai_b.webp"
    },
    {
      "id": "green-pitch-podium-no-1",
      "name": "Green Pitch Podium No. 1",
      "viName": "Bục Nhận Thưởng Số 1 Sân Cỏ",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2484_Furn_1606dimian_lvyin1haolingjiangtai_b.webp"
    },
    {
      "id": "green-pitch-team-bench",
      "name": "Green Pitch Team Bench",
      "viName": "Ghế Dự Bị Sân Bóng Cỏ Xanh",
      "category": "basic",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2485_Furn_1102zuoyi_lvyinqiuchangtibuxi_b.webp"
    },
    {
      "id": "green-pitch-soccer-ball-cart",
      "name": "Green Pitch Soccer Ball Cart",
      "viName": "Giỏ Bóng Sân Bóng Cỏ Xanh",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2486_Furn_1606dimian_lvyinqiuchangzuqiukuang_b.webp"
    },
    {
      "id": "green-pitch-goal",
      "name": "Green Pitch Goal",
      "viName": "Khung Thành Sân Bóng Cỏ Xanh",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2487_Furn_1606dimian_lvyinqiuchangqiumen_b.webp"
    },
    {
      "id": "green-pitch-portable-toilet",
      "name": "Green Pitch Portable Toilet",
      "viName": "Nhà Vệ Sinh Di Động Cỏ Xanh",
      "category": "decor",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2488_Furn_1606dimian_lvyinyidongweishengjian_b.webp"
    },
    {
      "id": "green-pitch-floodlight",
      "name": "Green Pitch Floodlight",
      "viName": "Đèn Chiếu Sáng Sân Bóng Cỏ Xanh",
      "category": "functional",
      "setTheme": {
        "game": "Green Pitch",
        "value": "Green Pitch"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2489_Furn_1302zhaoming_lvyinqiuchangzhaomingdeng_b.webp"
    },
    {
      "id": "floradise-dessert-stand",
      "name": "Floradise Dessert Stand",
      "viName": "Quầy Món Tráng Miệng Miền Hoa Nở",
      "category": "decor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2491_Furn_1605zhuomian_huayexijutianpintai_b.webp"
    },
    {
      "id": "floradise-letter-box",
      "name": "Floradise Letter Box",
      "viName": "Hộp Tâm Ý Miền Hoa Nở",
      "category": "decor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2492_Furn_1601lvzhi_huayexijuxinyixiang_b.webp"
    },
    {
      "id": "floradise-flower-basket",
      "name": "Floradise Flower Basket",
      "viName": "Giỏ Đầy Hoa Miền Hoa Nở",
      "category": "greenery",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2493_Furn_1601lvzhi_huayexijuhuamanlan_b.webp"
    },
    {
      "id": "floradise-echo-stone",
      "name": "Floradise Echo Stone",
      "viName": "Đá Tiếng Vọng Miền Hoa Nở",
      "category": "outdoor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2494_Furn_1606dimian_huayexijuhuishengshi_b.webp"
    },
    {
      "id": "floradise-jumbo-balloon",
      "name": "Floradise Jumbo Balloon",
      "viName": "Bóng Bay Lớn Miền Hoa Nở",
      "category": "decor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2495_Furn_1606dimian_huayexijudaqiqiu_b.webp"
    },
    {
      "id": "floradise-signpost",
      "name": "Floradise Signpost",
      "viName": "Biển Chỉ Đường Miền Hoa Nở",
      "category": "decor",
      "setTheme": {
        "game": "Floradise",
        "value": "Floradise"
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2496_Furn_1606dimian_huayexijuzhilupai_b.webp"
    },
    {
      "id": "harmony-at-home-red-envelope-tower",
      "name": "Harmony at Home Red Envelope Tower",
      "viName": "Tháp Phong Bì Hòa Thuận",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2519_Furn_1605zhuomian_renhejiashunhongbaota_b.webp"
    },
    {
      "id": "carefree-red-envelope-tower",
      "name": "Carefree Red Envelope Tower",
      "viName": "Tháp Phong Bì Thong Dong",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2520_Furn_1606dimian_congcongrongronghongbaota_b.webp"
    },
    {
      "id": "all-hearts-united-red-envelope-tower",
      "name": "All Hearts United Red Envelope Tower",
      "viName": "Tháp Phong Bì Đồng Tâm",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2521_Furn_1606dimian_wanzhongyixinhongbaota_b.webp"
    },
    {
      "id": "seaside-pa-speaker",
      "name": "Seaside PA Speaker",
      "viName": "Loa Lớn Ven Biển",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2529_Furn_1301dianqi_haianbiandayinxiang_b.webp"
    },
    {
      "id": "seaside-popcorn-cart",
      "name": "Seaside Popcorn Cart",
      "viName": "Xe Bắp Rang Bơ Ven Biển",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2530_Furn_1606dimian_haianbianbaomihuache_b.webp"
    },
    {
      "id": "professional-fill-light",
      "name": "Professional Fill Light",
      "viName": "Đèn Trợ Sáng Quay Chụp Chuyên Nghiệp",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2531_Furn_1302zhaoming_zhuanyepaishebuguangdeng_b.webp"
    },
    {
      "id": "professional-projector",
      "name": "Professional Projector",
      "viName": "Máy Chiếu Chuyên Nghiệp",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2532_Furn_1301dianqi_zhuanyefangyingji_b.webp"
    },
    {
      "id": "flashing-tire-lamp",
      "name": "Flashing Tire Lamp",
      "viName": "Đèn Lốp Xe Nhấp Nháy",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2533_Furn_1302zhaoming_shanshuoluntaideng_b.webp"
    },
    {
      "id": "omni-tome",
      "name": "Omni-Tome",
      "viName": "Vạn Tượng Toàn Thư",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2534_Furn_1606dimian_wanxiangzhishu_b.webp"
    },
    {
      "id": "colorful-balloon-set-3",
      "name": "Colorful Balloon Set #3",
      "viName": "Bộ Bóng Bay Sắc Màu 3",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2535_Furn_1606dimian_binfenqiqiuzusanhao_b.webp"
    },
    {
      "id": "photo-homeward-by-starlight",
      "name": "Photo: Homeward by Starlight",
      "viName": "Ảnh Về Nhà Dưới Ánh Sao",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2560_Furn_1502bigua_xingyeguichaoxiangpian_b.webp"
    },
    {
      "id": "photo-random-high-five",
      "name": "Photo: Random High-Five",
      "viName": "Ảnh Đập Tay Bí Ẩn",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2561_Furn_1502bigua_mizhijizhangxiangpian_b.webp"
    },
    {
      "id": "photo-starsea-dash",
      "name": "Photo: Starsea Dash",
      "viName": "Ảnh Lướt Giữa Biển Sao",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2562_Furn_1502bigua_xinghaifeichixiangpian_b.webp"
    },
    {
      "id": "photo-sophisticated-aura",
      "name": "Photo: Sophisticated Aura",
      "viName": "Ảnh Khí Chất Trưởng Thành",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2563_Furn_1502bigua_chengshuqizhixiangpian_b.webp"
    },
    {
      "id": "photo-mo-rush",
      "name": "Photo: Mo Rush",
      "viName": "Ảnh Chưa Vội Chưa Vội",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2564_Furn_1502bigua_mojimojixiangpian_b.webp"
    },
    {
      "id": "photo-king-palta",
      "name": "Photo: King Palta",
      "viName": "Ảnh Vua Palta",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2565_Furn_1502bigua_badadadawangxiangpian_b.webp"
    },
    {
      "id": "colorful-lily-box",
      "name": "Colorful Lily Box",
      "viName": "Hộp Bách Hợp Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2566_Furn_1601lvzhi_binfenbaihexiang_b.webp"
    },
    {
      "id": "colorful-daisy-box",
      "name": "Colorful Daisy Box",
      "viName": "Hộp Cúc Dại Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2567_Furn_1601lvzhi_binfenchujuxiang_b.webp"
    },
    {
      "id": "colorful-mooncycle-rose-box",
      "name": "Colorful Mooncycle Rose Box",
      "viName": "Hộp Nguyệt Quý Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2568_Furn_1601lvzhi_binfenyuejixiang_b.webp"
    },
    {
      "id": "colorful-dwarf-dahlia-box",
      "name": "Colorful Dwarf Dahlia Box",
      "viName": "Hộp Thược Dược Nhỏ Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2569_Furn_1601lvzhi_binfenxiaolihuaxiang_b.webp"
    },
    {
      "id": "colorful-bellflower-box",
      "name": "Colorful Bellflower Box",
      "viName": "Hộp Hoa Chuông Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2570_Furn_1601lvzhi_binfenfenglingcaoxiang_b.webp"
    },
    {
      "id": "colorful-stock-box",
      "name": "Colorful Stock Box",
      "viName": "Hộp Violet Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2571_Furn_1601lvzhi_binfenziluolanxiang_b.webp"
    },
    {
      "id": "colorful-sunflower-box",
      "name": "Colorful Sunflower Box",
      "viName": "Hộp Hoa Hướng Dương Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2572_Furn_1601lvzhi_binfenxiangrikuixiang_b.webp"
    },
    {
      "id": "colorful-king-protea-box",
      "name": "Colorful King Protea Box",
      "viName": "Hộp Thảo Đường Hoàng Đế Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2573_Furn_1601lvzhi_binfendiwanghuaxiang_b.webp"
    },
    {
      "id": "colorful-amaryllis-box",
      "name": "Colorful Amaryllis Box",
      "viName": "Hộp Hoa Huệ Tây Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2575_Furn_1601lvzhi_binfenzhudinghongxiang_b.webp"
    },
    {
      "id": "potted-agapanthus",
      "name": "Potted Agapanthus",
      "viName": "Chậu Thanh Anh",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2576_Furn_1601lvzhi_baizilianpenzai_b.webp"
    },
    {
      "id": "two-tone-potted-agapanthus",
      "name": "Two-Tone Potted Agapanthus",
      "viName": "Chậu Thanh Anh 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2577_Furn_1601lvzhi_shuangsebaizilianpenzai_b.webp"
    },
    {
      "id": "colorful-agapanthus-box",
      "name": "Colorful Agapanthus Box",
      "viName": "Rương Thanh Anh Rực Rỡ",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2578_Furn_1601lvzhi_binfenbaizilianxiang_b.webp"
    },
    {
      "id": "potted-canna",
      "name": "Potted Canna",
      "viName": "Chậu Chuối Hoa",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2579_Furn_1601lvzhi_meirenjiaopenzai_b.webp"
    },
    {
      "id": "two-tone-potted-cannas",
      "name": "Two-Tone Potted Cannas",
      "viName": "Chậu Chuối Hoa 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2580_Furn_1601lvzhi_shuangsemeirenjiaopenzai_b.webp"
    },
    {
      "id": "colorful-canna-box",
      "name": "Colorful Canna Box",
      "viName": "Hộp Chuối Hoa Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2581_Furn_1601lvzhi_binfenmeirenjiaoxiang_b.webp"
    },
    {
      "id": "potted-moss-rose",
      "name": "Potted Moss Rose",
      "viName": "Chậu Hoa Mười Giờ",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2582_Furn_1601lvzhi_dahuamachixianpenzai_b.webp"
    },
    {
      "id": "two-tone-potted-moss-roses",
      "name": "Two-Tone Potted Moss Roses",
      "viName": "Hoa Mười Giờ 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2583_Furn_1601lvzhi_shuangsedahuamachixianpenzai_b.webp"
    },
    {
      "id": "colorful-moss-rose-box",
      "name": "Colorful Moss Rose Box",
      "viName": "Hoa Mười Giờ Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2584_Furn_1601lvzhi_binfenshuangsedahuamachixian_b.webp"
    },
    {
      "id": "potted-petunia",
      "name": "Potted Petunia",
      "viName": "Chậu Dạ Yến Thảo",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2585_Furn_1601lvzhi_aiqianniupenzai_b.webp"
    },
    {
      "id": "two-tone-potted-petunias",
      "name": "Two-Tone Potted Petunias",
      "viName": "Chậu Dạ Yến Thảo 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2586_Furn_1601lvzhi_shuangseaiqianniupenzai_b.webp"
    },
    {
      "id": "colorful-petunia-box",
      "name": "Colorful Petunia Box",
      "viName": "Hộp Dạ Yến Thảo Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2587_Furn_1601lvzhi_binfenaiqianniuxiang_b.webp"
    },
    {
      "id": "potted-winter-adonis",
      "name": "Potted Winter Adonis",
      "viName": "Chậu Adonis Băng",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2588_Furn_1601lvzhi_binlinghuapenzai_b.webp"
    },
    {
      "id": "two-toned-potted-winter-adonis",
      "name": "Two-Toned Potted Winter Adonis",
      "viName": "Chậu Adonis Băng 2 Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2589_Furn_1601lvzhi_shuangsebinlinghuapenzai_b.webp"
    },
    {
      "id": "colorful-winter-adonis-box",
      "name": "Colorful Winter Adonis Box",
      "viName": "Hộp Adonis Băng Sắc Màu",
      "category": "greenery",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2590_Furn_1601lvzhi_binfenbinlinghuaxiang_b.webp"
    },
    {
      "id": "serendipity-convex-mirror",
      "name": "Serendipity Convex Mirror",
      "viName": "Gương Góc Phố Hội Ngộ Bất Ngờ",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2591_Furn_1606dimian_jingxixiehouzhuanjiaojing_b.webp"
    },
    {
      "id": "nurture-a-planet-pole-banner",
      "name": "Nurture a Planet Pole Banner",
      "viName": "Cùng Nhau Cắm Cờ Tinh Hành Đạo",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2592_Furn_1606dimian_yiqizhongxingxingdaoqi_b.webp"
    },
    {
      "id": "warm-hug-snowman",
      "name": "Warm Hug Snowman",
      "viName": "Người Tuyết Ôm Ấm Áp",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2593_Furn_1606dimian_wennuanyongbaoxueren_b.webp"
    },
    {
      "id": "winter-plum-flooring",
      "name": "Winter Plum Flooring",
      "viName": "Sàn Mai Lạnh Chẳng Hay",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2594_Furn_1203diban_buzhihanmeidiban_b.webp"
    },
    {
      "id": "photo-gone-with-the-breeze",
      "name": "Photo: Gone with the Breeze",
      "viName": "Ảnh Gió Thổi Là Bay",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2598_Furn_1502bigua_fengyichuijiufeixiangpian_b.webp"
    },
    {
      "id": "photo-wishes-woven-by-fate",
      "name": "Photo: Wishes Woven by Fate",
      "viName": "Ảnh Cầu Nguyện Nhân Quả",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2599_Furn_1502bigua_yinguoqiyuanxiangpian_b.webp"
    },
    {
      "id": "photo-heyu-and-his-family",
      "name": "Photo: Heyu and His Family",
      "viName": "Ảnh Nhà Họ Yu Có He",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2600_Furn_1502bigua_yujiayouhexiangpian_b.webp"
    },
    {
      "id": "spellstream-floral-frame",
      "name": "Spellstream Floral Frame",
      "viName": "Khung Hoa Ngân Hà Tóc Ma Thuật",
      "category": "decor",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2601_Furn_1606dimian_mofaxinghehuakuang_b.webp"
    },
    {
      "id": "anchor-day-swing",
      "name": "Anchor Day Swing",
      "viName": "Xích Đu Kỷ Niệm Ngày Sao Nghỉ",
      "category": "basic",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2602_Furn_1102zuoyi_xingxirijinianqiuqian_b.webp"
    },
    {
      "id": "archery-target",
      "name": "Archery Target",
      "viName": "Bia Bắn Cung",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2603_Furn_1701yule_jianba_b.webp"
    },
    {
      "id": "iv-stand",
      "name": "IV Stand",
      "viName": "Giá Truyền Dịch Y Tế",
      "category": "functional",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2713_Furn_1606dimian_yiyongshuyejia_b.webp"
    },
    {
      "id": "simple-wallpaper",
      "name": "Simple Wallpaper",
      "viName": "Giấy Dán Tường Mộc Mạc",
      "category": "fixtures",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2776_Furn_1202bizhi_pusuqiangzhi_b.webp"
    },
    {
      "id": "cooking-counter",
      "name": "Cooking Counter",
      "viName": "Bếp",
      "category": "other",
      "setTheme": {
        "value": null
      },
      "buyPrice": 0,
      "sellPrice": 0,
      "materials": [],
      "img": "https://cdn.miracleparade.com/icons/2000030_GameplayEntity_Cook_pengrentai_b.webp"
    }
  ],
  "clothing": [
    {
      "id": "starry-curls",
      "name": "Starry Curls",
      "viName": "Tóc Xoăn Lấp Lánh",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60204_P_hair_703xingmaojuanfa_b.webp"
    },
    {
      "id": "pigtails-with-bangs",
      "name": "Pigtails With Bangs",
      "viName": "Búi Đôi Mái Thưa",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60205_P_hair_701liuhaishuangbinfa_b.webp"
    },
    {
      "id": "side-part-twin-braids",
      "name": "Side-Part Twin Braids",
      "viName": "Bím Đuôi Ngựa Ngôi Lệch",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60206_P_hair_702xiefenmaweibianfa_b.webp"
    },
    {
      "id": "black-combat-boots",
      "name": "Black Combat Boots",
      "viName": "Bốt Martin Đen",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60270_P_shoes_1204heisemadingxue_303_b.webp"
    },
    {
      "id": "diamond-cardigan",
      "name": "Diamond Cardigan",
      "viName": "Cardigan Hình Thoi",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60274_P_top_1005lingwenshuangniumaoyi_b.webp"
    },
    {
      "id": "simple-long-jeans",
      "name": "Simple Long Jeans",
      "viName": "Quần Dài Denim Đơn Giản",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60275_P_bot_1104jiandanniuzaichangku_b.webp"
    },
    {
      "id": "dewy-grass-farming-garb",
      "name": "Dewy Grass Farming Garb",
      "viName": "Đồ Làm Nông Đẫm Sương",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60310_P_top_1006lucaoyifu_b.webp"
    },
    {
      "id": "dewy-grass-farming-shorts",
      "name": "Dewy Grass Farming Shorts",
      "viName": "Quần Làm Nông Đẫm Sương",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60311_P_bot_1103lucaonongku_b.webp"
    },
    {
      "id": "dewy-grass-farming-boots",
      "name": "Dewy Grass Farming Boots",
      "viName": "Giày Làm Nông Đẫm Sương",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60312_P_shoes_1204lucaonongxie_b.webp"
    },
    {
      "id": "dewy-grass-farming-hat",
      "name": "Dewy Grass Farming Hat",
      "viName": "Nón Lá Làm Nông Đẫm Sương",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60313_P_hat_1501lucaodouli_b.webp"
    },
    {
      "id": "new-rain-shan",
      "name": "New Rain Shan",
      "viName": "Sơmi Ngắn Sau Mưa",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60314_P_top_1006xinyuduanshan_b.webp"
    },
    {
      "id": "new-rain-gloves",
      "name": "New Rain Gloves",
      "viName": "Găng Tay Dài Sau Mưa",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60315_P_gloves_1402xinyuchangshoutao_b.webp"
    },
    {
      "id": "new-rain-shorts",
      "name": "New Rain Shorts",
      "viName": "Quần Ngắn Sau Mưa",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60316_P_bot_1103xinyuduanku_b.webp"
    },
    {
      "id": "new-rain-short-boots",
      "name": "New Rain Short Boots",
      "viName": "Bốt Ngắn Sau Mưa",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60317_P_shoes_1204xinyuduanxue_b.webp"
    },
    {
      "id": "new-rain-sun-hat",
      "name": "New Rain Sun Hat",
      "viName": "Mũ Che Nắng Sau Mưa",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60318_P_hat_1501xinyuzheyangmao_b.webp"
    },
    {
      "id": "hardy-craftsman-top",
      "name": "Hardy Craftsman Top",
      "viName": "Áo Thợ Chăm Chỉ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60319_P_top_1002huoligongjiangshangyi_b.webp"
    },
    {
      "id": "hardy-craftsman-boots",
      "name": "Hardy Craftsman Boots",
      "viName": "Bốt Thợ Chăm Chỉ",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60320_P_shoes_1204huoligongjiangxue_b.webp"
    },
    {
      "id": "hardy-work-bandana",
      "name": "Hardy Work Bandana",
      "viName": "Mũ Làm Việc Chăm Chỉ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60321_P_hat_1501huoligongzuomao_b.webp"
    },
    {
      "id": "hardy-craftsman-gloves",
      "name": "Hardy Craftsman Gloves",
      "viName": "Găng Tay Thợ Chăm Chỉ",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60322_P_gloves_1402huoligongjiangshoutao_b.webp"
    },
    {
      "id": "hardy-utility-pants",
      "name": "Hardy Utility Pants",
      "viName": "Quần Túi Hộp Bền Chắc",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60323_P_bot_1104huoligongzhuangku_b.webp"
    },
    {
      "id": "simple-denim-jacket",
      "name": "Simple Denim Jacket",
      "viName": "Áo Denim Đơn Giản",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60324_P_top_1006jiandanniuzaishangyi_b.webp"
    },
    {
      "id": "simple-white-sneakers",
      "name": "Simple White Sneakers",
      "viName": "Sneakers Trắng Đơn Giản",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60326_P_shoes_1203jiandanxiaobaixie_b.webp"
    },
    {
      "id": "rose-latte-school-hairband",
      "name": "Rose Latte School Hairband",
      "viName": "Băng Đô Học Viện Rose Latte",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60327_P_hat_1502fenkaxueyuanfagu_b.webp"
    },
    {
      "id": "rose-latte-school-dress",
      "name": "Rose Latte School Dress",
      "viName": "Đầm Học Viện Rose Latte",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60328_P_dress_903fenkaxueyuanlianyiqun_b.webp"
    },
    {
      "id": "snow-latte-socks",
      "name": "Snow Latte Socks",
      "viName": "Vớ Ống Vừa Nâu Kem",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60329_P_sock_1304xuekagaotongwa_b.webp"
    },
    {
      "id": "dark-latte-school-shoes",
      "name": "Dark Latte School Shoes",
      "viName": "Giày Học Viện Nâu Đậm",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60330_P_shoes_1202shenkaxueyuanxie_b.webp"
    },
    {
      "id": "light-roast-flat-cap",
      "name": "Light Roast Flat Cap",
      "viName": "Mũ Lưỡi Trai Nâu Nhạt",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60331_P_hat_1501qiankayashemao_b.webp"
    },
    {
      "id": "navy-cafe-apron",
      "name": "Navy Cafe Apron",
      "viName": "Tạp Dề Sóng Sâu",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60332_P_dress_903shenlanbeidaiqun_b.webp"
    },
    {
      "id": "dark-roast-canvas-shoes",
      "name": "Dark Roast Canvas Shoes",
      "viName": "Giày Canvas Nâu Đậm",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60333_P_shoes_1203shenkafanbuxie_b.webp"
    },
    {
      "id": "blossoming-gardenia-hanfu",
      "name": "Blossoming Gardenia Hanfu",
      "viName": "Đầm Hoa Đào Nở Rộ",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60334_P_dress_903yuetaohuakailianyiqun_b.webp"
    },
    {
      "id": "blossoming-gardenia-hair-bow",
      "name": "Blossoming Gardenia Hair Bow",
      "viName": "Phụ Kiện Tóc Hoa Đào Nở Rộ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60335_P_hat_1502yuetaohuakaifashi_b.webp"
    },
    {
      "id": "blossoming-gardenia-cloth-shoes",
      "name": "Blossoming Gardenia Cloth Shoes",
      "viName": "Giày Vải Hoa Đào Nở Rộ",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60336_P_shoes_1202yuetaohuakaibuxie_b.webp"
    },
    {
      "id": "sylvan-dream-dinosaur-onesie",
      "name": "Sylvan Dream Dinosaur Onesie",
      "viName": "Đồ Ngủ Khủng Long Mộng Mị",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60341_P_suit_8qimengkonglongshuiyi_b.webp"
    },
    {
      "id": "realm-of-stars-ballgown",
      "name": "Realm of Stars Ballgown",
      "viName": "Váy Dạ Hội Vương Quốc Sao",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60342_P_dress_903xingyezhijinglifuqun_b.webp"
    },
    {
      "id": "realm-of-stars-mary-janes",
      "name": "Realm of Stars Mary Janes",
      "viName": "Giày Da Vương Quốc Sao",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60343_P_shoes_1202xingyezhijingxiaopixie_b.webp"
    },
    {
      "id": "realm-of-stars-tights",
      "name": "Realm of Stars Tights",
      "viName": "Vớ Quần Vương Quốc Sao",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60344_P_sock_1308xingyezhijingliankuwa_b.webp"
    },
    {
      "id": "realm-of-stars-gloves",
      "name": "Realm of Stars Gloves",
      "viName": "Găng Tay Vương Quốc Sao",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60345_P_gloves_1402xingyezhijingshoutao_b.webp"
    },
    {
      "id": "realm-of-stars-mini-top-hat",
      "name": "Realm of Stars Mini Top Hat",
      "viName": "Mũ Phớt Vương Quốc Sao",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60346_P_hat_1502xingyezhijinglimao_b.webp"
    },
    {
      "id": "explorer-s-top",
      "name": "Explorer's Top",
      "viName": "Áo Thám Hiểm",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60347_P_top_1004tanyeshangyi_b.webp"
    },
    {
      "id": "explorer-s-hat",
      "name": "Explorer's Hat",
      "viName": "Mũ Thám Hiểm",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60348_P_hat_1501tanyemaozi_b.webp"
    },
    {
      "id": "explorer-s-shorts",
      "name": "Explorer's Shorts",
      "viName": "Quần Ngắn Thám Hiểm",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60349_P_bot_1103tanyeduanku_b.webp"
    },
    {
      "id": "explorer-s-sneakers",
      "name": "Explorer's Sneakers",
      "viName": "Giày Thể Thao Thám Hiểm",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60350_P_shoes_1203tanyeyundongxie_b.webp"
    },
    {
      "id": "explorer-s-skirt",
      "name": "Explorer's Skirt",
      "viName": "Váy Ngắn Thám Hiểm",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60351_P_bot_1101tanyeduanqun_b.webp"
    },
    {
      "id": "cape-jasmine-hairband",
      "name": "Cape Jasmine Hairband",
      "viName": "Băng Đô Hoa Dành Dành",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60352_P_hat_1502qingzhitoutao_b.webp"
    },
    {
      "id": "cape-jasmine-top",
      "name": "Cape Jasmine Top",
      "viName": "Áo Hoa Dành Dành",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60353_P_top_1003qingzhishangyi_b.webp"
    },
    {
      "id": "cape-jasmine-shorts",
      "name": "Cape Jasmine Shorts",
      "viName": "Quần Hoa Dành Dành",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60354_P_bot_1103qingzhihuaku_b.webp"
    },
    {
      "id": "cape-jasmine-ji",
      "name": "Cape Jasmine Ji",
      "viName": "Dép Gỗ Hoa Dành Dành",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60355_P_shoes_1201qingzhihualiangji_b.webp"
    },
    {
      "id": "cherry-tomato-hat",
      "name": "Cherry Tomato Hat",
      "viName": "Mũ Cà Chua Bi",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60356_P_hat_1501liuyueshimaozi_b.webp"
    },
    {
      "id": "cherry-tomato-top",
      "name": "Cherry Tomato Top",
      "viName": "Áo Cà Chua Bi",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60357_P_top_1003liuyueshishangyi_b.webp"
    },
    {
      "id": "cherry-tomato-shorts",
      "name": "Cherry Tomato Shorts",
      "viName": "Quần Ngắn Cà Chua Bi",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60358_P_bot_1103liuyueshiduanku_b.webp"
    },
    {
      "id": "cherry-tomato-socks",
      "name": "Cherry Tomato Socks",
      "viName": "Vớ Cà Chua Bi",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60359_P_sock_1302liuyueshiwazi_b.webp"
    },
    {
      "id": "cherry-tomato-doll-shoes",
      "name": "Cherry Tomato Doll Shoes",
      "viName": "Giày Da Nhỏ Cà Chua Bi",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60360_P_shoes_1202liuyueshixiaopixie_b.webp"
    },
    {
      "id": "aviator-mk-i-cap",
      "name": "Aviator Mk. I Cap",
      "viName": "Mũ Phi Hành Gia I",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60361_P_hat_1503feixingjiayihaomaozi_b.webp"
    },
    {
      "id": "aviator-mk-i-jacket",
      "name": "Aviator Mk. I Jacket",
      "viName": "Áo Phi Hành Gia I",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60362_P_top_1006feixingjiayihaoshangyi_b.webp"
    },
    {
      "id": "aviator-mk-i-shorts",
      "name": "Aviator Mk. I Shorts",
      "viName": "Quần Ngắn Phi Hành Gia I",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60363_P_bot_1103feixingjiayihaoduanku_b.webp"
    },
    {
      "id": "aviator-mk-i-boots",
      "name": "Aviator Mk. I Boots",
      "viName": "Bốt Phi Hành Gia I",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60364_P_shoes_1204feixingjiayihaoxuezi_b.webp"
    },
    {
      "id": "mummy-of-the-great-sun-outfit",
      "name": "Mummy of the Great Sun Outfit",
      "viName": "Bộ Vải Quấn Dưới Nắng Gắt",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60365_P_suit_8lierichanbutaozhuang_b.webp"
    },
    {
      "id": "cosmic-traveler-helmet",
      "name": "Cosmic Traveler Helmet",
      "viName": "Mũ Bảo Hiểm Dạo Bước Vũ Trụ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60366_P_hat_1503xingkongmanbutoukui_b.webp"
    },
    {
      "id": "cosmic-traveler-spacesuit",
      "name": "Cosmic Traveler Spacesuit",
      "viName": "Đồ Dạo Bước Vũ Trụ",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60367_P_suit_8xingkongmanbufu_b.webp"
    },
    {
      "id": "sunny-orange-jacket",
      "name": "Sunny Orange Jacket",
      "viName": "Áo Khoác Cam Mặt Trời Chói Chang",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60368_P_top_1006jiaoyangchengwaitao_b.webp"
    },
    {
      "id": "sunny-orange-biker-shorts",
      "name": "Sunny Orange Biker Shorts",
      "viName": "Quần Đạp Xe Cam Mặt Trời Chói Chang",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60369_P_bot_1104jiaoyangqixingku_b.webp"
    },
    {
      "id": "sunny-orange-helmet",
      "name": "Sunny Orange Helmet",
      "viName": "Mũ Bảo Hiểm Cam Mặt Trời Chói Chang",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60370_P_hat_1503jiaoyangcehngtoukui_b.webp"
    },
    {
      "id": "sunny-orange-sneakers",
      "name": "Sunny Orange Sneakers",
      "viName": "Giày Thể Thao Cam Mặt Trời Chói Chang",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60371_P_shoes_1203jiaoyangcehngyundongxie_b.webp"
    },
    {
      "id": "olive-loomix-top",
      "name": "Olive Loomix Top",
      "viName": "Áo Loomix Đồng Xanh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60372_P_top_1004qingyexiaoxingqiushangyi_b.webp"
    },
    {
      "id": "short-hair-with-fringe",
      "name": "Short Hair With Fringe",
      "viName": "Tóc Ngắn Mái Ngang",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60377_P_hair_701qieduanfa_b.webp"
    },
    {
      "id": "twin-tailed-princess-curls",
      "name": "Twin-Tailed Princess Curls",
      "viName": "Tóc Xoăn Đôi Thục Nữ",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60378_P_hair_702shunvshuangjuanfa_b.webp"
    },
    {
      "id": "peach-blossom-double-buns",
      "name": "Peach Blossom Double Buns",
      "viName": "Búi Đôi Hoa Đào",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60379_P_hair_702taohuashuangji_b.webp"
    },
    {
      "id": "sweet-lychee-eyes",
      "name": "Sweet Lychee Eyes",
      "viName": "Mắt Vải Ngọt Ngào",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60380_P_eyes_2liyanyuantong_b.webp"
    },
    {
      "id": "casual-round-eyes",
      "name": "Casual Round Eyes",
      "viName": "Mắt Tròn Thường Nhật",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60381_P_eyes_2richangyuantong_b.webp"
    },
    {
      "id": "dazed-eyes",
      "name": "Dazed Eyes",
      "viName": "Mắt Bối Rối",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60382_P_eyes_2sangqiyuntong_b.webp"
    },
    {
      "id": "dreambound-eyes",
      "name": "Dreambound Eyes",
      "viName": "Mắt Mộng U Tối",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60383_P_eyes_2shenyuansangtong_b.webp"
    },
    {
      "id": "crystal-cat-eyes",
      "name": "Crystal Cat Eyes",
      "viName": "Mắt Mèo Pha Lê",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60384_P_eyes_2maoyanjingtong_b.webp"
    },
    {
      "id": "elegant-light-eyes",
      "name": "Elegant Light Eyes",
      "viName": "Mắt Sáng Thanh Lịch",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60385_P_eyes_2danyaqiantong_b.webp"
    },
    {
      "id": "loomix-nova-skirt",
      "name": "Loomix Nova Skirt",
      "viName": "Váy Ngắn Loomix Nova",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60386_P_bot_1101xiaoxingqiuduanqun_b.webp"
    },
    {
      "id": "loomix-nova-patch-socks",
      "name": "Loomix Nova Patch Socks",
      "viName": "Vớ Vá Loomix Nova",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60387_P_sock_1308xiaoxingqiupinjiewa_b.webp"
    },
    {
      "id": "loomix-nova-high-tops",
      "name": "Loomix Nova High Tops",
      "viName": "Giày Cao Cổ Loomix Nova",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60388_P_shoes_1203xiaoxingqiugaobangxie_b.webp"
    },
    {
      "id": "loomix-nova-capris",
      "name": "Loomix Nova Capris",
      "viName": "Quần Lửng Loomix Nova",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60401_P_bot_1104xiaoxingqiubafenku_b.webp"
    },
    {
      "id": "loomix-nova-socks",
      "name": "Loomix Nova Socks",
      "viName": "Vớ Ngắn Loomix Nova",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60402_P_sock_1303xiaoxingqiuduanwa_b.webp"
    },
    {
      "id": "loomix-nova-sneakers",
      "name": "Loomix Nova Sneakers",
      "viName": "Giày Thể Thao Loomix Nova",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60403_P_shoes_1203xiaoxingqiuyundongxie_b.webp"
    },
    {
      "id": "wonky-cat-witch-s-hat",
      "name": "Wonky Cat Witch's Hat",
      "viName": "Mũ Ma Nữ Mèo Nghiêng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60406_P_hat_1501waixiaomiaomonvmao_b.webp"
    },
    {
      "id": "wonky-cat-witch-s-dress",
      "name": "Wonky Cat Witch's Dress",
      "viName": "Váy Ma Nữ Mèo Nghiêng",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60407_P_dress_903waixiaomiaomonvqun_b.webp"
    },
    {
      "id": "wonky-cat-witch-s-leggings",
      "name": "Wonky Cat Witch's Leggings",
      "viName": "Vớ Ma Nữ Mèo Nghiêng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60408_P_sock_1308waixiaomiaomonvwa_b.webp"
    },
    {
      "id": "wonky-cat-smirkin-shoes",
      "name": "Wonky Cat Smirkin' Shoes",
      "viName": "Giày Mèo Nghiêng Cười",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60409_P_shoes_1202waixiaomiaohuaixiaoxie_b.webp"
    },
    {
      "id": "beige-loomix-top",
      "name": "Beige Loomix Top",
      "viName": "Áo Loomix Cát Vàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60410_P_top_1004huangshaxiaoxingqiushangyi_b.webp"
    },
    {
      "id": "cerulean-loomix-top",
      "name": "Cerulean Loomix Top",
      "viName": "Áo Loomix Xanh Biếc",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60412_P_top_1004weilanxiaoxingqiushangyi_b.webp"
    },
    {
      "id": "amethyst-loomix-top",
      "name": "Amethyst Loomix Top",
      "viName": "Áo Loomix Tử Tinh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60414_P_top_1004zijingxiaoxingqiushangyi_b.webp"
    },
    {
      "id": "handcrafted-tree-sapling-hat",
      "name": "Handcrafted Tree Sapling Hat",
      "viName": "Mũ Cây Non Handmade",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60416_P_hat_1501shougongshuyamao_b.webp"
    },
    {
      "id": "handcrafted-navigator-hat",
      "name": "Handcrafted Navigator Hat",
      "viName": "Mũ Chữ Hàng Hải Handmade",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60417_P_hat_1501shougonghanghaizimumao_b.webp"
    },
    {
      "id": "handcrafted-lucky-clover-hat",
      "name": "Handcrafted Lucky Clover Hat",
      "viName": "Mũ Cỏ 4 Lá Handmade",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60418_P_hat_1501shougongxingyunsiyemao_b.webp"
    },
    {
      "id": "handcrafted-waving-hand-bucket-hat",
      "name": "Handcrafted Waving Hand Bucket Hat",
      "viName": "Mũ Tai Bèo Vẫy Tay Handmade",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60419_P_hat_1501shougonghuizhangmao_b.webp"
    },
    {
      "id": "handcrafted-topo-bucket-hat",
      "name": "Handcrafted Topo Bucket Hat",
      "viName": "Mũ Tai Bèo Chóp Cao Handmade",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60420_P_hat_1501shougongshanxingmao_b.webp"
    },
    {
      "id": "handcrafted-cactus-hat",
      "name": "Handcrafted Cactus Hat",
      "viName": "Mũ Xương Rồng Handmade",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60421_P_hat_1501shougongxianrenzhangmao_b.webp"
    },
    {
      "id": "handcrafted-fishtastic-hat",
      "name": "Handcrafted Fishtastic Hat",
      "viName": "Mũ Cá Siêu Xịn Handmade",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60422_P_hat_1501shougongyuqumao_b.webp"
    },
    {
      "id": "handstitched-sunbeam-hat",
      "name": "Handstitched Sunbeam Hat",
      "viName": "Mũ Đi Nắng Thêu Tay",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60423_P_hat_1501shougongfengxianriguangmao_b.webp"
    },
    {
      "id": "handstitched-peachy-pink-hat",
      "name": "Handstitched Peachy Pink Hat",
      "viName": "Mũ Đỏ Hồng Thêu Tay",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60424_P_hat_1501shougongfengxianfenhongmao_b.webp"
    },
    {
      "id": "handstitched-pleated-hat",
      "name": "Handstitched Pleated Hat",
      "viName": "Mũ Xếp Ly Thêu Tay",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60425_P_hat_1501shougongfengxianshuwenmao_b.webp"
    },
    {
      "id": "cotton-clouds-bff-outfit",
      "name": "Cotton Clouds BFF Outfit",
      "viName": "Đồ BFF Mây Gấm",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60427_P_dress_903mianyunzhiyoufu_b.webp"
    },
    {
      "id": "abundant-harvest-bff-outfit",
      "name": "Abundant Harvest BFF Outfit",
      "viName": "Đồ BFF Mùa Bội Thu",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60428_P_dress_903fengnianzhiyoufu_b.webp"
    },
    {
      "id": "ripped-by-design-bff-outfit",
      "name": "Ripped by Design BFF Outfit",
      "viName": "Đồ BFF Rách Phong Cách",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60429_P_top_1002podongyoulizhiyoufu_b.webp"
    },
    {
      "id": "yakgenuity-bff-outfit",
      "name": "Yakgenuity BFF Outfit",
      "viName": "Đồ BFF Tư Duy Độc Đáo",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60430_P_top_1002yakexiangxiangzhiyoufu_b.webp"
    },
    {
      "id": "sproutling-bff-outfit",
      "name": "Sproutling BFF Outfit",
      "viName": "Đồ BFF Đốn Tim",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60431_P_top_1002mengcaofamingzhiyoufu_b.webp"
    },
    {
      "id": "textured-medium-bowl-cut",
      "name": "Textured Medium Bowl Cut",
      "viName": "Tóc Bowl Cut Vừa",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60432_P_hair_704suigaizhongchangfa_b.webp"
    },
    {
      "id": "blossoming-gardenia-tights",
      "name": "Blossoming Gardenia Tights",
      "viName": "Vớ Quần Hoa Đào Nở Rộ",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60434_P_sock_1308yuetaohuakailiankuwa_b.webp"
    },
    {
      "id": "black-tights",
      "name": "Black Tights",
      "viName": "Vớ Quần Đen",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60435_P_sock_1308heiseliankuwa_b.webp"
    },
    {
      "id": "white-striped-tights",
      "name": "White Striped Tights",
      "viName": "Vớ Quần Sọc Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60436_P_sock_1308baisetiaowenliankuwa_b.webp"
    },
    {
      "id": "gray-striped-tights",
      "name": "Gray Striped Tights",
      "viName": "Vớ Quần Sọc Xám",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60437_P_sock_1308huisetiaowenliankuwa_b.webp"
    },
    {
      "id": "black-striped-tights",
      "name": "Black Striped Tights",
      "viName": "Vớ Quần Sọc Đen",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60438_P_sock_1308heisetiaowenliankuwa_b.webp"
    },
    {
      "id": "black-diamond-tights",
      "name": "Black Diamond Tights",
      "viName": "Vớ Quần Argyle Đen",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60439_P_sock_1308heiselinggeliankuwa_b.webp"
    },
    {
      "id": "brown-argyle-tights",
      "name": "Brown Argyle Tights",
      "viName": "Vớ Quần Argyle Nâu",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60440_P_sock_1308huazonglinggeliankuwa_b.webp"
    },
    {
      "id": "gray-white-argyle-tights",
      "name": "Gray & White Argyle Tights",
      "viName": "Vớ Quần Argyle Xám Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60441_P_sock_1308huibailinggeliankuwa_b.webp"
    },
    {
      "id": "green-striped-tights",
      "name": "Green Striped Tights",
      "viName": "Vớ Quần Sọc Lục",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60442_P_sock_1308lvsetiaowenliankuwa_b.webp"
    },
    {
      "id": "orange-yellow-checkered-tights",
      "name": "Orange & Yellow Checkered Tights",
      "viName": "Vớ Quần Caro Cam Vàng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60443_P_sock_1308chenghuangfanggeliankuwa_b.webp"
    },
    {
      "id": "pink-black-argyle-socks",
      "name": "Pink & Black Argyle Socks",
      "viName": "Vớ Ngắn Argyle Hồng Đen",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60444_P_sock_1303fenheilinggedudanwa_b.webp"
    },
    {
      "id": "orange-yellow-argyle-socks",
      "name": "Orange & Yellow Argyle Socks",
      "viName": "Vớ Ngắn Argyle Cam Vàng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60445_P_sock_1303chenghuanglinggeduanwa_b.webp"
    },
    {
      "id": "sound-of-the-waves-socks",
      "name": "Sound of the Waves Socks",
      "viName": "Vớ Ngắn Lặng Nghe Sóng Biển",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60446_P_sock_1303hailangtingshengduanwa_b.webp"
    },
    {
      "id": "green-checkered-socks",
      "name": "Green Checkered Socks",
      "viName": "Vớ Ngắn Caro Lục",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60447_P_sock_1303lvsefanggeduanwa_b.webp"
    },
    {
      "id": "orange-ribbed-socks",
      "name": "Orange Ribbed Socks",
      "viName": "Vớ Ngắn Sọc Cam Vàng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60448_P_sock_1303chenghuangtiaowenduanwa_b.webp"
    },
    {
      "id": "polka-dot-red-toe-socks",
      "name": "Polka Dot Red Toe Socks",
      "viName": "Vớ Ngắn Xỏ Ngón Chấm Đỏ",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60449_P_sock_1303diandianhongzhiduanwa_b.webp"
    },
    {
      "id": "gray-with-black-toe-socks",
      "name": "Gray with Black Toe Socks",
      "viName": "Vớ Ngắn Xỏ Ngón Đen Xám",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60450_P_sock_1303huiseheizhiduanwa_b.webp"
    },
    {
      "id": "white-sports-socks",
      "name": "White Sports Socks",
      "viName": "Vớ Ngắn Thể Thao Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60451_P_sock_1303baiseyundongduanwa_b.webp"
    },
    {
      "id": "white-with-yellow-toe-socks",
      "name": "White with Yellow Toe Socks",
      "viName": "Vớ Ngắn Xỏ Ngón Vàng Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60452_P_sock_1303baisehuangzhiduanwa_b.webp"
    },
    {
      "id": "brown-star-socks",
      "name": "Brown Star Socks",
      "viName": "Vớ Ngắn Sao Xinh Nâu",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60453_P_sock_1303hesexingxingduanwa_b.webp"
    },
    {
      "id": "pink-snooze-dinosaur-onesie",
      "name": "Pink Snooze Dinosaur Onesie",
      "viName": "Đồ Ngủ Khủng Long Hồng",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60454_P_suit_8fenmiankonglongshuiyi_b.webp"
    },
    {
      "id": "amber-dinosaur-onesie",
      "name": "Amber Dinosaur Onesie",
      "viName": "Đồ Ngủ Khủng Long Vàng Rực",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60455_P_suit_8dianhuangkonglongshuiyi_b.webp"
    },
    {
      "id": "melanosaur-onesie",
      "name": "Melanosaur Onesie",
      "viName": "Đồ Ngủ Khủng Long Đồi Đen",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60456_P_suit_8heiqiukonglongshuiyi_b.webp"
    },
    {
      "id": "fire-bringer-dinosaur-onesie",
      "name": "Fire Bringer Dinosaur Onesie",
      "viName": "Đồ Ngủ Khủng Long Trộm Lửa",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60457_P_suit_8daohuokonglongshuiyi_b.webp"
    },
    {
      "id": "azure-grace-dinosaur-onesie",
      "name": "Azure Grace Dinosaur Onesie",
      "viName": "Đồ Ngủ Khủng Long Lam Lanh Lợi",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60458_P_suit_8lanlingkonglongshuiyi_b.webp"
    },
    {
      "id": "wispfire-top",
      "name": "Wispfire Top",
      "viName": "Áo Lửa Tinh Linh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60459_P_top_1004youlannaohuoshangyi_b.webp"
    },
    {
      "id": "wispfire-stacked-pants",
      "name": "Wispfire Stacked Pants",
      "viName": "Quần Lửa Tinh Linh",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60460_P_bot_1105youlannaohuoduiduiku_b.webp"
    },
    {
      "id": "wispfire-headband",
      "name": "Wispfire Headband",
      "viName": "Băng Đô Lửa Tinh Linh",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60461_P_hat_1502youlannaohuotoujin_b.webp"
    },
    {
      "id": "wispfire-dress-shoes",
      "name": "Wispfire Dress Shoes",
      "viName": "Giày Da Lửa Tinh Linh",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60462_P_shoes_1202youlannaohuoxiezi_b.webp"
    },
    {
      "id": "cloudborne-petals-daxiushan",
      "name": "Cloudborne Petals Daxiushan",
      "viName": "Áo Tay Rộng Hoa Mây",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60463_P_top_1003liuyunruidaxiushan_b.webp"
    },
    {
      "id": "cloudborne-petals-mamianqun",
      "name": "Cloudborne Petals Mamianqun",
      "viName": "Váy Mã Diện Hoa Mây",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60464_P_bot_1102liuyunruimamianqun_b.webp"
    },
    {
      "id": "cloudborne-petals-hair-clips",
      "name": "Cloudborne Petals Hair Clips",
      "viName": "Bộ Cài Tóc Hoa Mây",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60465_P_hat_1502liuyunruiyanbin_b.webp"
    },
    {
      "id": "cloudborne-petals-silken-shoes",
      "name": "Cloudborne Petals Silken Shoes",
      "viName": "Giày Lụa Hoa Mây",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60466_P_shoes_1204liuyunruisilv_b.webp"
    },
    {
      "id": "legato-concert-jacket",
      "name": "Legato Concert Jacket",
      "viName": "Đồ Diễn Legato",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60467_P_top_1006yueyaoshiyinyanchufu_b.webp"
    },
    {
      "id": "legato-concert-pants",
      "name": "Legato Concert Pants",
      "viName": "Quần Diễn Legato",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60468_P_bot_1104yueyaoshiyinyanchuku_b.webp"
    },
    {
      "id": "legato-gold-rimmed-glasses",
      "name": "Legato Gold-Rimmed Glasses",
      "viName": "Kính Gọng Vàng Legato",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60469_P_eyedec_16yueyaoshiyinjinsijing_b.webp"
    },
    {
      "id": "legato-shoes",
      "name": "Legato Shoes",
      "viName": "Giày Legato",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60470_P_shoes_1204yueyaoshiyinxie_b.webp"
    },
    {
      "id": "legato-hairpin",
      "name": "Legato Hairpin",
      "viName": "Phụ Kiện Tóc Legato",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60471_P_hat_1502yueyaoshiyinfashi_b.webp"
    },
    {
      "id": "legato-gloves",
      "name": "Legato Gloves",
      "viName": "Găng Tay Legato",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60472_P_gloves_1402yueyaoshiyinshoutao_b.webp"
    },
    {
      "id": "hollow-bamboo-suit",
      "name": "Hollow Bamboo Suit",
      "viName": "Đồ Con Quay Tre",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60473_P_suit_8yitongkongzhufu_b.webp"
    },
    {
      "id": "hollow-bamboo-gloves",
      "name": "Hollow Bamboo Gloves",
      "viName": "Găng Tay Con Quay Tre",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60474_P_gloves_1402yitongkongzhushoutao_b.webp"
    },
    {
      "id": "hollow-bamboo-mustache",
      "name": "Hollow Bamboo Mustache",
      "viName": "Râu Con Quay Tre",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60475_P_moudec_17yitongkongzhuxiaoxu_b.webp"
    },
    {
      "id": "hollow-bamboo-boots",
      "name": "Hollow Bamboo Boots",
      "viName": "Bốt Con Quay Tre",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60476_P_shoes_1204yitongkongzhuxue_b.webp"
    },
    {
      "id": "hollow-bamboo-long-socks",
      "name": "Hollow Bamboo Long Socks",
      "viName": "Vớ Dài Con Quay Tre",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60477_P_sock_1307yitongkongzhuchangtongwa_b.webp"
    },
    {
      "id": "mocha-beret",
      "name": "Mocha Beret",
      "viName": "Mũ Beret Mocha",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60478_P_hat_1501mokabeileimao_b.webp"
    },
    {
      "id": "mocha-canvas-shoes",
      "name": "Mocha Canvas Shoes",
      "viName": "Giày Canvas Mocha",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60479_P_shoes_1203mokafanbuxie_b.webp"
    },
    {
      "id": "mocha-pinafore-dress",
      "name": "Mocha Pinafore Dress",
      "viName": "Tạp Dề Mocha",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60480_P_dress_903mokabeidaiqun_b.webp"
    },
    {
      "id": "blue-craftsman-top",
      "name": "Blue Craftsman Top",
      "viName": "Áo Nghệ Nhân Sắc Xanh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60481_P_top_1002qinlangongjiangshangyi_b.webp"
    },
    {
      "id": "white-cargo-pants",
      "name": "White Cargo Pants",
      "viName": "Quần Túi Hộp Trắng Chăm Chỉ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60482_P_bot_1104qinbaigongzhuangku_b.webp"
    },
    {
      "id": "brown-craftsman-boots",
      "name": "Brown Craftsman Boots",
      "viName": "Bốt Nghệ Nhân Sắc Nâu",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60483_P_shoes_1204qinkagongjiangxue_b.webp"
    },
    {
      "id": "orange-craftsman-gloves",
      "name": "Orange Craftsman Gloves",
      "viName": "Găng Tay Nghệ Nhân Sắc Cam",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60484_P_gloves_1402qinchenggongjiangshoutao_b.webp"
    },
    {
      "id": "orange-craftsman-beret",
      "name": "Orange Craftsman Beret",
      "viName": "Mũ Nghệ Nhân Sắc Cam",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60485_P_hat_1501qinchenggongjiangmao_b.webp"
    },
    {
      "id": "cherry-blossom-biker-jacket",
      "name": "Cherry Blossom Biker Jacket",
      "viName": "Áo Khoác Mô Tô Hoa Anh Đào",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60486_P_top_1006yingmanqixingwaitao_b.webp"
    },
    {
      "id": "cherry-blossom-biker-shorts",
      "name": "Cherry Blossom Biker Shorts",
      "viName": "Quần Mô Tô Hoa Anh Đào",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60487_P_bot_1104yingmanqixingku_b.webp"
    },
    {
      "id": "cherry-blossom-sneakers",
      "name": "Cherry Blossom Sneakers",
      "viName": "Giày Thể Thao Hoa Anh Đào",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60488_P_shoes_1203yingmanyundongxie_b.webp"
    },
    {
      "id": "cherry-blossom-helmet",
      "name": "Cherry Blossom Helmet",
      "viName": "Mũ Bảo Hiểm Hoa Anh Đào",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60489_P_hat_1503yingmantoukui_b.webp"
    },
    {
      "id": "legato-long-socks",
      "name": "Legato Long Socks",
      "viName": "Vớ Khóa Legato",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60490_P_sock_1306yueyaoshiyinkoudaiwa_b.webp"
    },
    {
      "id": "deckgraff-beanie",
      "name": "Deckgraff Beanie",
      "viName": "Mũ Deckgraff",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60491_P_hat_1501bancaichaohuimao_b.webp"
    },
    {
      "id": "deckgraff-jacket",
      "name": "Deckgraff Jacket",
      "viName": "Đồ Deckgraff",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60492_P_top_1006bancaichaohuifu_b.webp"
    },
    {
      "id": "deckgraff-pants",
      "name": "Deckgraff Pants",
      "viName": "Quần Deckgraff",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60493_P_bot_1105bancaichaohuiku_b.webp"
    },
    {
      "id": "deckgraff-sneakers",
      "name": "Deckgraff Sneakers",
      "viName": "Giày Deckgraff",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60494_P_shoes_1203bancaichaohuixie_b.webp"
    },
    {
      "id": "fernograff-beanie",
      "name": "Fernograff Beanie",
      "viName": "Mũ Fernograff",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60495_P_hat_1501cuihuochaohuimao_b.webp"
    },
    {
      "id": "fernograff-jacket",
      "name": "Fernograff Jacket",
      "viName": "Đồ Fernograff",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60496_P_top_1006cuihuochaohuifu_b.webp"
    },
    {
      "id": "fernograff-pants",
      "name": "Fernograff Pants",
      "viName": "Quần Fernograff",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60497_P_bot_1105cuihuochaohuiku_b.webp"
    },
    {
      "id": "fernograff-sneakers",
      "name": "Fernograff Sneakers",
      "viName": "Giày Fernograff",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60498_P_shoes_1203cuihuochaohuixie_b.webp"
    },
    {
      "id": "grayowl-witchknight-s-armor",
      "name": "Grayowl Witchknight's Armor",
      "viName": "Giáp Kỵ Sĩ Phù Thủy Ưng Xám",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60499_P_top_1006huiyingwuqikaijia_b.webp"
    },
    {
      "id": "grayowl-witchknight-s-greaves",
      "name": "Grayowl Witchknight's Greaves",
      "viName": "Giáp Quần Kỵ Sĩ Phù Thủy Ưng Xám",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60500_P_bot_1103huiyingwuqikaijiaku_b.webp"
    },
    {
      "id": "grayowl-witchknight-s-long-socks",
      "name": "Grayowl Witchknight's Long Socks",
      "viName": "Vớ Dài Kỵ Sĩ Phù Thủy Ưng Xám",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60501_P_sock_1308huiyingwuqichangwa_b.webp"
    },
    {
      "id": "grayowl-witchknight-s-hat",
      "name": "Grayowl Witchknight's Hat",
      "viName": "Mũ Kỵ Sĩ Phù Thủy Ưng Xám",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60502_P_hat_1501huiyingwuqimaozi_b.webp"
    },
    {
      "id": "grayowl-witchknight-s-boots",
      "name": "Grayowl Witchknight's Boots",
      "viName": "Bốt Kỵ Sĩ Phù Thủy Ưng Xám",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60503_P_shoes_1204huiyingwuqixue_b.webp"
    },
    {
      "id": "grayowl-witchknight-s-gloves",
      "name": "Grayowl Witchknight's Gloves",
      "viName": "Găng Tay Kỵ Sĩ Phù Thủy Ưng Xám",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60504_P_gloves_1401huiyingwuqishoutao_b.webp"
    },
    {
      "id": "grayowl-witchknight-s-cape",
      "name": "Grayowl Witchknight's Cape",
      "viName": "Khoác Kỵ Sĩ Phù Thủy Ưng Xám",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60505_P_backdec_1901huiyingwuqipifeng_b.webp"
    },
    {
      "id": "wispfire-cape",
      "name": "Wispfire Cape",
      "viName": "Khăn Choàng Lửa Tinh Linh",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60506_P_backdec_901youlannaohuopijian_b.webp"
    },
    {
      "id": "legato-tailcoat",
      "name": "Legato Tailcoat",
      "viName": "Áo Đuôi Tôm Legato",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60507_P_backdec_901yueyaoshiyinyanweipeng_b.webp"
    },
    {
      "id": "graff-white-mask",
      "name": "Graff White Mask",
      "viName": "Khẩu Trang Trắng Graff",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60508_P_moudec_17chaohuibaikouzhao_b.webp"
    },
    {
      "id": "graff-black-mask",
      "name": "Graff Black Mask",
      "viName": "Khẩu Trang Đen Graff",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60509_P_moudec_17chaohuiheikouzhao_b.webp"
    },
    {
      "id": "silver-ginkgo-gua",
      "name": "Silver Ginkgo Gua",
      "viName": "Áo Khoác Lá Bạc Tựa Thu",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60510_P_top_1006yinyeruqiugua_b.webp"
    },
    {
      "id": "silver-ginkgo-ku",
      "name": "Silver Ginkgo Ku",
      "viName": "Đèn Lồng Lá Bạc Tựa Thu",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60511_P_bot_1105yinyeruqiudenglongku_b.webp"
    },
    {
      "id": "silver-ginkgo-fabric-shoes",
      "name": "Silver Ginkgo Fabric Shoes",
      "viName": "Giày Vải Lá Bạc Tựa Thu",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60512_P_shoes_1202yinyeruqiubuxie_b.webp"
    },
    {
      "id": "silver-ginkgo-socks",
      "name": "Silver Ginkgo Socks",
      "viName": "Vớ Lá Bạc Tựa Thu",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60513_P_sock_1304yinyeruqiuwa_b.webp"
    },
    {
      "id": "sleepymoon-nightcap",
      "name": "Sleepymoon Nightcap",
      "viName": "Mũ Ngủ Trăng Thơ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60514_P_hat_1501mianyueshuimao_b.webp"
    },
    {
      "id": "sleepymoon-nightgown",
      "name": "Sleepymoon Nightgown",
      "viName": "Áo Choàng Ngủ Trăng Thơ",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60515_P_dress_903mianyueshuipao_b.webp"
    },
    {
      "id": "sleepymoon-bed-socks",
      "name": "Sleepymoon Bed Socks",
      "viName": "Vớ Ngủ Trăng Thơ",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60516_P_sock_1303mianyueshuiwa_b.webp"
    },
    {
      "id": "sleepymoon-slippers",
      "name": "Sleepymoon Slippers",
      "viName": "Dép Ngủ Trăng Thơ",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60517_P_shoes_1201mianyuetuoxie_b.webp"
    },
    {
      "id": "polystar-nightcap",
      "name": "Polystar Nightcap",
      "viName": "Mũ Ngủ Muôn Sao",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60518_P_hat_1501xingluoshuimao_b.webp"
    },
    {
      "id": "polystar-nightgown",
      "name": "Polystar Nightgown",
      "viName": "Áo Choàng Ngủ Muôn Sao",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60519_P_dress_903xingluoshuipao_b.webp"
    },
    {
      "id": "polystar-bed-socks",
      "name": "Polystar Bed Socks",
      "viName": "Vớ Ngủ Muôn Sao",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60520_P_sock_1303xingluoshuiwa_b.webp"
    },
    {
      "id": "polystar-slippers",
      "name": "Polystar Slippers",
      "viName": "Dép Ngủ Muôn Sao",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60521_P_shoes_1201xingluotuoxie_b.webp"
    },
    {
      "id": "candyland-puffy-dress",
      "name": "Candyland Puffy Dress",
      "viName": "Váy Bồng Bềnh Thiên Đường Kẹo",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60522_P_dress_903tangmengqun_b.webp"
    },
    {
      "id": "candyland-staff",
      "name": "Candyland Staff",
      "viName": "Gậy Thiên Đường Kẹo",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60523_P_handheld_20tangmengshouzhang_b.webp"
    },
    {
      "id": "candyland-tights",
      "name": "Candyland Tights",
      "viName": "Vớ Quần Thiên Đường Kẹo",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60524_P_sock_1308tangmengkuwa_b.webp"
    },
    {
      "id": "candyland-boots",
      "name": "Candyland Boots",
      "viName": "Bốt Thiên Đường Kẹo",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60525_P_shoes_1204tangmengxue_b.webp"
    },
    {
      "id": "candyland-headband",
      "name": "Candyland Headband",
      "viName": "Băng Đô Thiên Đường Kẹo",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60526_P_hat_1502tangmengfagu_b.webp"
    },
    {
      "id": "candyland-gloves",
      "name": "Candyland Gloves",
      "viName": "Găng Tay Thiên Đường Kẹo",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60527_P_handdec_2201tangmengshouxiu_b.webp"
    },
    {
      "id": "candyland-bubble",
      "name": "Candyland Bubble",
      "viName": "Bong Bóng Thiên Đường Kẹo",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60528_P_moudec_17tangmengpaopao_b.webp"
    },
    {
      "id": "bright-round-eyes",
      "name": "Bright Round Eyes",
      "viName": "Mắt Tròn Tươi Sáng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60529_P_eyes_2minglangyuantong_b.webp"
    },
    {
      "id": "sanpaku-eyes",
      "name": "Sanpaku Eyes",
      "viName": "Mắt Sanpaku",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60530_P_eyes_2sanbaidantong_b.webp"
    },
    {
      "id": "choppy-crop",
      "name": "Choppy Crop",
      "viName": "Tóc Tỉa Layer",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60535_P_hair_703litisuifa_b.webp"
    },
    {
      "id": "messy-short-hair",
      "name": "Messy Short Hair",
      "viName": "Tóc Ngắn Tự Nhiên",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60536_P_hair_703suixingduanfa_b.webp"
    },
    {
      "id": "sunseeker-s-top",
      "name": "Sunseeker's Top",
      "viName": "Áo Hướng Dương",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60542_P_top_1002xiangyangshangyi_b.webp"
    },
    {
      "id": "sunseeker-s-baggy-pants",
      "name": "Sunseeker's Baggy Pants",
      "viName": "Quần Ống Rộng Hướng Dương",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60543_P_bot_1104xiangyangkuotuiku_b.webp"
    },
    {
      "id": "sunseeker-s-sandals",
      "name": "Sunseeker's Sandals",
      "viName": "Sandal Hướng Dương",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60544_P_shoes_1204xiangyangliangxie_b.webp"
    },
    {
      "id": "sunseeker-s-sunflower-headpiece",
      "name": "Sunseeker's Sunflower Headpiece",
      "viName": "Trang Sức Hoa Hướng Dương",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60545_P_hat_1502xiangyangkuihuatoushi_b.webp"
    },
    {
      "id": "lotus-leaf-top",
      "name": "Lotus Leaf Top",
      "viName": "Áo Lá Sen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60546_P_top_1002qingyuanshangyi_b.webp"
    },
    {
      "id": "lotus-leaf-shorts",
      "name": "Lotus Leaf Shorts",
      "viName": "Quần Ngắn Lá Sen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60547_P_bot_1103qingyuanduanku_b.webp"
    },
    {
      "id": "lotus-leaf-cloth-shoes",
      "name": "Lotus Leaf Cloth Shoes",
      "viName": "Giày Vải Lá Sen",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60548_P_shoes_1204qingyuanbuxie_b.webp"
    },
    {
      "id": "lotus-leaf-headpiece",
      "name": "Lotus Leaf Headpiece",
      "viName": "Trang Sức Lá Sen Thanh Viên",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60549_P_hat_1502qingyuanheyetoushi_b.webp"
    },
    {
      "id": "preppy-white-shirt",
      "name": "Preppy White Shirt",
      "viName": "Sơmi Trắng Preppy",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60558_P_top_1003xueyuanbaichenyi_b.webp"
    },
    {
      "id": "pea-green-sweater",
      "name": "Pea Green Sweater",
      "viName": "Áo Dệt Kim Đậu Xanh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60559_P_top_1005doulvzhenzhishangyi_b.webp"
    },
    {
      "id": "honeybear-hoodie",
      "name": "Honeybear Hoodie",
      "viName": "Áo Hoodie Gấu Mật Ong",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60560_P_top_1004fengmixiongweiyi_b.webp"
    },
    {
      "id": "brown-plaid-pants",
      "name": "Brown Plaid Pants",
      "viName": "Quần Caro Cà Phê",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60561_P_bot_1105kafeisegewenku_b.webp"
    },
    {
      "id": "preppy-red-plaid-skirt",
      "name": "Preppy Red Plaid Skirt",
      "viName": "Váy Caro Đỏ Preppy",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60562_P_bot_1101xueyuanhonggequn_b.webp"
    },
    {
      "id": "honeybear-canvas-shoes",
      "name": "Honeybear Canvas Shoes",
      "viName": "Giày Canvas Gấu Mật Ong",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60563_P_shoes_1203fengmixiongfanbuxie_b.webp"
    },
    {
      "id": "preppy-black-loafers",
      "name": "Preppy Black Loafers",
      "viName": "Giày Da Đen Preppy",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60564_P_shoes_1202xueyuanheipixie_b.webp"
    },
    {
      "id": "preppy-black-ribbed-socks",
      "name": "Preppy Black Ribbed Socks",
      "viName": "Tất Sọc Đen Preppy",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60565_P_sock_1304xueyuanheitiaowenwa_b.webp"
    },
    {
      "id": "black-gray-polka-dot-socks",
      "name": "Black & Gray Polka Dot Socks",
      "viName": "Vớ Ngắn Chấm Bi Đen Xám",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60566_P_sock_1305heihuibodianduanwa_b.webp"
    },
    {
      "id": "preppy-round-glasses",
      "name": "Preppy Round Glasses",
      "viName": "Kính Gọng Tròn Preppy",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60567_P_eyedec_16xueyuanyuankuangyanjing_b.webp"
    },
    {
      "id": "honeybear-headband",
      "name": "Honeybear Headband",
      "viName": "Băng Đô Gấu Mật Ong",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60568_P_hat_1502fengmixiongfagu_b.webp"
    },
    {
      "id": "pink-white-polka-dot-cami",
      "name": "Pink & White Polka Dot Cami",
      "viName": "Áo Hai Dây Chấm Bi Hồng Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60569_P_top_1001fenbaibodiandiaodai_b.webp"
    },
    {
      "id": "blue-ruffle-midi-skirt",
      "name": "Blue Ruffle Midi Skirt",
      "viName": "Váy Dài Viền Ren Xanh",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60570_P_bot_1102lansehuabianchangqun_b.webp"
    },
    {
      "id": "yellow-white-striped-knee-socks",
      "name": "Yellow & White Striped Knee Socks",
      "viName": "Tất Sọc Vàng Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60571_P_sock_1307huangbaitiaowenwa_b.webp"
    },
    {
      "id": "white-bow-headband",
      "name": "White Bow Headband",
      "viName": "Băng Đô Nơ Bướm Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60572_P_hat_1502baisehudiejiefagu_b.webp"
    },
    {
      "id": "little-black-dress",
      "name": "Little Black Dress",
      "viName": "Đầm Đen Cổ Điển",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60573_P_dress_903jingdianheiselianyiqun_b.webp"
    },
    {
      "id": "simple-flip-flops",
      "name": "Simple Flip-Flops",
      "viName": "Dép Xỏ Ngón Đơn Giản",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60574_P_shoes_1201jiandanrenzituo_b.webp"
    },
    {
      "id": "chic-black-cat-eye-sunglasses",
      "name": "Chic Black Cat-Eye Sunglasses",
      "viName": "Kính Râm Mắt Mèo Đen Thời Trang",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60575_P_eyedec_16shishangheimaoyanmojing_b.webp"
    },
    {
      "id": "basic-facial-mask",
      "name": "Basic Facial Mask",
      "viName": "Mặt Nạ Dưỡng Da Thường",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60584_P_mask_18putonghufumianmo_b.webp"
    },
    {
      "id": "brown-backpack",
      "name": "Brown Backpack",
      "viName": "Ba Lô Nâu",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60585_P_backdec_1903zongseshuangjianbao_b.webp"
    },
    {
      "id": "brown-beret",
      "name": "Brown Beret",
      "viName": "Mũ Beret Nâu",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60586_P_hat_1501zongsebeileimao_b.webp"
    },
    {
      "id": "bazaar-pointed-hat",
      "name": "Bazaar Pointed Hat",
      "viName": "Mũ Chóp Nhọn Chợ Phiên",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60587_P_hat_1501xingkongjiejianjiaomao_b.webp"
    },
    {
      "id": "bazaar-top",
      "name": "Bazaar Top",
      "viName": "Áo Chợ Phiên",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60588_P_top_1004xingkongjieshangyi_b.webp"
    },
    {
      "id": "bazaar-shorts",
      "name": "Bazaar Shorts",
      "viName": "Quần Ngắn Chợ Phiên",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60589_P_bot_1104xingkongjieduanku_b.webp"
    },
    {
      "id": "bazaar-socks",
      "name": "Bazaar Socks",
      "viName": "Vớ Ngắn Chợ Phiên",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60590_P_sock_1305xingkongjieduanwa_b.webp"
    },
    {
      "id": "bazaar-boots",
      "name": "Bazaar Boots",
      "viName": "Bốt Ngắn Chợ Phiên",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60591_P_shoes_1204xingkongjieduanxue_b.webp"
    },
    {
      "id": "bazaar-balloon-skirt",
      "name": "Bazaar Balloon Skirt",
      "viName": "Váy Nụ Hoa Chợ Phiên",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60592_P_bot_1101xingkongjiehuabaoqun_b.webp"
    },
    {
      "id": "dreamspark-eyes",
      "name": "Dreamspark Eyes",
      "viName": "Mắt Sao Sáng Tìm Mộng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60593_P_eyes_2youmengxingyaotong_b.webp"
    },
    {
      "id": "dreamseeker-s-star-cluster-tresses",
      "name": "Dreamseeker's Star Cluster Tresses",
      "viName": "Tóc Dài Ánh Sao Tìm Mộng",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60594_P_hair_702xunmengxingtuanchangfa_b.webp"
    },
    {
      "id": "dreamseeker-s-staff",
      "name": "Dreamseeker's Staff",
      "viName": "Gậy Cụm Sao Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60595_P_handheld_20xunmengqunxingshouzhang_b.webp"
    },
    {
      "id": "galactic-dreamseeker-s-cape",
      "name": "Galactic Dreamseeker's Cape",
      "viName": "Khoác Ngân Hà Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60596_P_backdec_1903xunmengxinghepifeng_b.webp"
    },
    {
      "id": "galactic-dreamseeker-s-frilled-beret",
      "name": "Galactic Dreamseeker's Frilled Beret",
      "viName": "Mũ Viền Ren Ngân Hà Tìm Mộng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60597_P_hat_1501xunmengxinghehuabianmao_b.webp"
    },
    {
      "id": "galactic-dreamseeker-s-dress",
      "name": "Galactic Dreamseeker's Dress",
      "viName": "Đầm Ngân Hà Tìm Mộng",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60598_P_dress_903xunmengxinghelianyiqun_b.webp"
    },
    {
      "id": "galactic-dreamseeker-s-boots",
      "name": "Galactic Dreamseeker's Boots",
      "viName": "Giày Ngân Hà Tìm Mộng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60599_P_shoes_1204xunmengxinghexue_b.webp"
    },
    {
      "id": "galactic-dreamseeker-s-socks",
      "name": "Galactic Dreamseeker's Socks",
      "viName": "Vớ Ngân Hà Tìm Mộng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60600_P_sock_1306xunmengxinghewa_b.webp"
    },
    {
      "id": "galactic-dreamseeker-s-gloves",
      "name": "Galactic Dreamseeker's Gloves",
      "viName": "Găng Tay Ngân Hà Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60601_P_gloves_1402xunmengxingheshoutao_b.webp"
    },
    {
      "id": "galactic-dreamseeker-s-earring",
      "name": "Galactic Dreamseeker's Earring",
      "viName": "Khuyên Tai Ngân Hà Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60602_P_eardec_21xunmengxingheershi_b.webp"
    },
    {
      "id": "color-block-cuff-t-shirt",
      "name": "Color-Block Cuff T-Shirt",
      "viName": "Áo Thun Xắn Tay Màu Tương Phản",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60603_P_top_1002zhuangsefanxiutxu_b.webp"
    },
    {
      "id": "cuffed-denim-shorts",
      "name": "Cuffed Denim Shorts",
      "viName": "Quần Ngắn Denim Gập Gấu",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60604_P_bot_1103fanbianniuzaiduanku_b.webp"
    },
    {
      "id": "white-adhesive-bandage",
      "name": "White Adhesive Bandage",
      "viName": "Băng Cá Nhân Trắng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60605_P_moudec_17baisechuangketie_b.webp"
    },
    {
      "id": "silver-headphones",
      "name": "Silver Headphones",
      "viName": "Headphones Bạc",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60606_P_hat_1502yinsetoudaishierji_b.webp"
    },
    {
      "id": "lucent-eyes",
      "name": "Lucent Eyes",
      "viName": "Đôi Mắt Trong Veo",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60607_P_eyes_2qingcheliangtong_b.webp"
    },
    {
      "id": "starry-eyes",
      "name": "Starry Eyes",
      "viName": "Mắt Lấp Lánh",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60608_P_eyes_2shizixingtong_b.webp"
    },
    {
      "id": "gentle-round-eyes",
      "name": "Gentle Round Eyes",
      "viName": "Mắt Tròn Dịu Dàng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60609_P_eyes_2wenheyuantong_b.webp"
    },
    {
      "id": "keen-almond-eyes",
      "name": "Keen Almond Eyes",
      "viName": "Mắt Hạnh Sắc Sảo",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60610_P_eyes_2yingqidantong_b.webp"
    },
    {
      "id": "sparkling-round-eyes",
      "name": "Sparkling Round Eyes",
      "viName": "Mắt Tròn Sức Sống",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60611_P_eyes_2huoliyuantong_b.webp"
    },
    {
      "id": "dot-eyes",
      "name": "Dot Eyes",
      "viName": "Mắt Chấm Tròn",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60612_P_eyes_2fangyuandoutong_b.webp"
    },
    {
      "id": "pink-shell-jacket",
      "name": "Pink Shell Jacket",
      "viName": "Áo Chống Gió Hồng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60613_P_top_1006fensechongfengyi_b.webp"
    },
    {
      "id": "casual-cargo-shorts",
      "name": "Casual Cargo Shorts",
      "viName": "Quần Ngắn Nhiều Túi Thường Ngày",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60614_P_bot_1103duokoudaixiuxianduanku_b.webp"
    },
    {
      "id": "red-platform-canvas-shoes",
      "name": "Red Platform Canvas Shoes",
      "viName": "Giày Canvas Đế Dày Đỏ",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60615_P_shoes_1204hongsehoudifanbuxie_b.webp"
    },
    {
      "id": "sleek-black-backpack",
      "name": "Sleek Black Backpack",
      "viName": "Ba Lô Đen Ngầu",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60616_P_backdec_1903kuheishuangjianbao_b.webp"
    },
    {
      "id": "simple-denim-overalls",
      "name": "Simple Denim Overalls",
      "viName": "Quần Yếm Denim Đơn Giản",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60617_P_dress_901jiandanniuzaibeidaiku_b.webp"
    },
    {
      "id": "black-white-striped-ankle-socks",
      "name": "Black & White Striped Ankle Socks",
      "viName": "Vớ Ngắn Sọc Đen Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60618_P_sock_1302heibaitiaowenduanwa_b.webp"
    },
    {
      "id": "pink-white-visor",
      "name": "Pink & White Visor",
      "viName": "Mũ Che Nắng Trắng Hồng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60619_P_hat_1501fenbaizheyangmao_b.webp"
    },
    {
      "id": "coffee-cup-headpiece",
      "name": "Coffee Cup Headpiece",
      "viName": "Mũ Một Tách Cà Phê",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60620_P_hat_1503yibeikafeimao_b.webp"
    },
    {
      "id": "beat-headband",
      "name": "Beat Headband",
      "viName": "Băng Đô Nhịp Điệu",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60621_P_hat_1502jiezoufagu_b.webp"
    },
    {
      "id": "hat-trick-headband",
      "name": "Hat-Trick Headband",
      "viName": "Băng Đô Lịch Sự",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60622_P_hat_1502limaofagu_b.webp"
    },
    {
      "id": "goodie-headband",
      "name": "Goodie Headband",
      "viName": "Băng Đô Hảo Hảo",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60623_P_hat_1502haohaofagu_b.webp"
    },
    {
      "id": "standard-rounded-brows",
      "name": "Standard Rounded Brows",
      "viName": "Mày Cong Tiêu Chuẩn",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60624_P_eyebrow_3biaozhunhumei_b.webp"
    },
    {
      "id": "droopy-brows",
      "name": "Droopy Brows",
      "viName": "Mày Thẳng Cụp",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60625_P_eyebrow_3zhichuimei_b.webp"
    },
    {
      "id": "thin-curved-brows",
      "name": "Thin Curved Brows",
      "viName": "Mày Cong Mảnh",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60626_P_eyebrow_3xianxiwanmei_b.webp"
    },
    {
      "id": "straight-brows",
      "name": "Straight Brows",
      "viName": "Mày Ngang Dài",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60627_P_eyebrow_3changpingmei_b.webp"
    },
    {
      "id": "short-rounded-brows",
      "name": "Short Rounded Brows",
      "viName": "Mày Cong Ngắn",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60628_P_eyebrow_3duanhumei_b.webp"
    },
    {
      "id": "thick-rounded-brows",
      "name": "Thick Rounded Brows",
      "viName": "Mày Rậm Cong Dài",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60629_P_eyebrow_3changhunongmei_b.webp"
    },
    {
      "id": "dot-brows",
      "name": "Dot Brows",
      "viName": "Mày Hạt Đậu Tam Giác",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60630_P_eyebrow_3sanjiaodoumei_b.webp"
    },
    {
      "id": "triangle-brows-2",
      "name": "Triangle Brows",
      "viName": "Mày Chùm Tam Giác",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60631_P_eyebrow_3sanjiaocumei_b.webp"
    },
    {
      "id": "high-pigtails",
      "name": "High Pigtails",
      "viName": "Tóc Đuôi Ngựa Đôi Năng Động",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60632_P_hair_702yuanqishuangmawei_b.webp"
    },
    {
      "id": "curtains",
      "name": "Curtains",
      "viName": "Quý Ông Rẽ Ngôi Giữa",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60633_P_hair_703shenshizhongfen_b.webp"
    },
    {
      "id": "long-silky-hair",
      "name": "Long Silky Hair",
      "viName": "Tóc Dài Suôn Mượt",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60634_P_hair_702roushunchangfa_b.webp"
    },
    {
      "id": "flippy-bob",
      "name": "Flippy Bob",
      "viName": "Tóc Ngắn Vểnh",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60635_P_hair_701qiaoqiaoduanfa_b.webp"
    },
    {
      "id": "spiky-front",
      "name": "Spiky Front",
      "viName": "Mái Dựng",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60636_P_hair_703litiqianci_b.webp"
    },
    {
      "id": "simple-locs",
      "name": "Simple Locs",
      "viName": "Tóc Bện Đơn Giản",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60637_P_hair_703yumilongzhafa_b.webp"
    },
    {
      "id": "proverb-headband",
      "name": "Proverb Headband",
      "viName": "Băng Đô Châm Ngôn",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60638_P_hat_1502zhenyanfagu_b.webp"
    },
    {
      "id": "doesn-t-equal-headband",
      "name": "Doesn't Equal Headband",
      "viName": "Băng Đô Bất Đẳng Thức",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60639_P_hat_1502budengshifagu_b.webp"
    },
    {
      "id": "stardash-uniform",
      "name": "StarDash Uniform",
      "viName": "Đồng Phục Đơn Hàng Sao",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60642_P_top_1006xingdingdangongzhuang_b.webp"
    },
    {
      "id": "stardash-helmet",
      "name": "StarDash Helmet",
      "viName": "Mũ Bảo Hiểm Đơn Hàng Sao",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60643_P_hat_1503xingdingdantoukui_b.webp"
    },
    {
      "id": "sandfarer-bff-outfit",
      "name": "Sandfarer BFF Outfit",
      "viName": "Đồ BFF Du Ngoạn Sa Mạc",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60646_P_dress_903shayeyuanlvzhiyoufu_b.webp"
    },
    {
      "id": "route-patrol-bff-outfit",
      "name": "Route Patrol BFF Outfit",
      "viName": "Đồ BFF Tuần Tra Hải Trình",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60647_P_dress_903hangluxunchazhiyoufu_b.webp"
    },
    {
      "id": "simple-gray-pleated-skirt",
      "name": "Simple Gray Pleated Skirt",
      "viName": "Chân Váy Xếp Ly Xám Đơn Giản",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60660_P_bot_1102jianyuehuibaizhequn_b.webp"
    },
    {
      "id": "green-baseball-jacket",
      "name": "Green Baseball Jacket",
      "viName": "Bộ Bóng Chày Lục",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60661_P_top_1006lvsebangqiufu_b.webp"
    },
    {
      "id": "gray-mini-pencil-skirt",
      "name": "Gray Mini Pencil Skirt",
      "viName": "Váy Ôm Body Xám",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60662_P_bot_1101huisebaotunqun_b.webp"
    },
    {
      "id": "trendy-yellow-basketball-jersey",
      "name": "Trendy Yellow Basketball Jersey",
      "viName": "Bộ Bóng Rổ Vàng Sành Điệu",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60663_P_top_1002chaoliuhuangkuanlanqiufu_b.webp"
    },
    {
      "id": "yellow-and-blue-collared-sweatshirt",
      "name": "Yellow and Blue Collared Sweatshirt",
      "viName": "Áo Hoodie Cổ Lật Vàng Xanh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60664_P_top_1004huanglanfanlingweiyi_b.webp"
    },
    {
      "id": "gray-layered-top",
      "name": "Gray Layered Top",
      "viName": "Áo Phối Lớp Xám",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60665_P_top_1004huisejialiangjian_b.webp"
    },
    {
      "id": "camel-suit-vest",
      "name": "Camel Suit Vest",
      "viName": "Áo Gi-lê Vest Nâu Nhạt",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60666_P_top_1003qianzongsexizhuangmajia_b.webp"
    },
    {
      "id": "navy-pinstripe-suit-jacket",
      "name": "Navy Pinstripe Suit Jacket",
      "viName": "Vest Sọc Xanh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60667_P_top_1006lansetiaowenxizhuang_b.webp"
    },
    {
      "id": "navy-pinstripe-suit-pants",
      "name": "Navy Pinstripe Suit Pants",
      "viName": "Quần Vest Sọc Xanh",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60668_P_bot_1105lansetiaowenxizhuangku_b.webp"
    },
    {
      "id": "pink-puffer-jacket",
      "name": "Pink Puffer Jacket",
      "viName": "Áo Khoác Lông Vũ Ngắn Hồng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60670_P_top_1006fenseduanyurongwaitao_b.webp"
    },
    {
      "id": "gray-sports-crop-top",
      "name": "Gray Sports Crop Top",
      "viName": "Crop Top Thể Thao Xám",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60671_P_top_1002huiseyundongduanshangyi_b.webp"
    },
    {
      "id": "elegant-spring-flared-skirt",
      "name": "Elegant Spring Flared Skirt",
      "viName": "Váy Xòe Ngày Xuân Thanh Lịch",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60672_P_bot_1105youyachunrisanqun_b.webp"
    },
    {
      "id": "puffy-mushroom-freckles",
      "name": "Puffy Mushroom Freckles",
      "viName": "Tàn Nhang Nấm Đùi Gà Phúng Phính",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60673_P_mianzhuang_23pengpengxingbaoguqueban_makeup_b.webp"
    },
    {
      "id": "puffy-mushroom-suit",
      "name": "Puffy Mushroom Suit",
      "viName": "Bộ Nấm Đùi Gà Phúng Phính",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60674_P_dress_901pengpengxingbaogufu_b.webp"
    },
    {
      "id": "puffy-mushroom-shoes",
      "name": "Puffy Mushroom Shoes",
      "viName": "Giày Nấm Đùi Gà Phúng Phính",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60675_P_shoes_1204pengpengxingbaoguxie_b.webp"
    },
    {
      "id": "astral-dreamseeker-s-hat",
      "name": "Astral Dreamseeker's Hat",
      "viName": "Mũ Ngôi Sao Tìm Mộng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60676_P_hat_1501xunmengxingchenmao_b.webp"
    },
    {
      "id": "stellardream-eyes",
      "name": "Stellardream Eyes",
      "viName": "Mắt Tìm Sao Truy Mộng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60677_P_eyes_2youxingshuomengtong_b.webp"
    },
    {
      "id": "dreamseeker-s-pleiades-short-hair",
      "name": "Dreamseeker's Pleiades Short Hair",
      "viName": "Tóc Ngắn Thất Nữ Tìm Mộng",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60678_P_hair_703xunmengxingangduanfa_b.webp"
    },
    {
      "id": "astral-dreamseeker-s-earring",
      "name": "Astral Dreamseeker's Earring",
      "viName": "Khuyên Tai Ngôi Sao Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60679_P_eardec_21xunmengxingchenershi_b.webp"
    },
    {
      "id": "astral-dreamseeker-s-gloves",
      "name": "Astral Dreamseeker's Gloves",
      "viName": "Găng Tay Ngôi Sao Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60680_P_gloves_1402xunmengxingchenshoutao_b.webp"
    },
    {
      "id": "astral-dreamseeker-s-cape",
      "name": "Astral Dreamseeker's Cape",
      "viName": "Khoác Ngôi Sao Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60681_P_backdec_1903xunmengxingchenpifeng_b.webp"
    },
    {
      "id": "astral-dreamseeker-s-top",
      "name": "Astral Dreamseeker's Top",
      "viName": "Áo Ngôi Sao Tìm Mộng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60682_P_top_1003xunmengxingchenshangyi_b.webp"
    },
    {
      "id": "astral-dreamseeker-s-shorts",
      "name": "Astral Dreamseeker's Shorts",
      "viName": "Quần Ngôi Sao Tìm Mộng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60683_P_bot_1103xunmengxingchenku_b.webp"
    },
    {
      "id": "dreamseeker-s-lantern",
      "name": "Dreamseeker's Lantern",
      "viName": "Đèn Lồng Cụm Sao Tìm Mộng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60684_P_handheld_20xunmengqunxingtideng_b.webp"
    },
    {
      "id": "astral-dreamseeker-s-boots",
      "name": "Astral Dreamseeker's Boots",
      "viName": "Giày Ngôi Sao Tìm Mộng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60685_P_shoes_1204xunmengxingchenxue_b.webp"
    },
    {
      "id": "cloud-waltz-dress",
      "name": "Cloud Waltz Dress",
      "viName": "Váy Đung Đưa Trời Mây",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60686_P_dress_903yunyaoqingkongqun_b.webp"
    },
    {
      "id": "cloud-waltz-shoes",
      "name": "Cloud Waltz Shoes",
      "viName": "Giày Đung Đưa Trời Mây",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60687_P_shoes_1202yunyaoqingkongxie_b.webp"
    },
    {
      "id": "cloud-waltz-pigtails",
      "name": "Cloud Waltz Pigtails",
      "viName": "Tóc Hai Đuôi Đung Đưa Trời Mây",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60688_P_hair_702yunyaoqingkongshuangmawei_b.webp"
    },
    {
      "id": "cloud-waltz-socks",
      "name": "Cloud Waltz Socks",
      "viName": "Vớ Đung Đưa Trời Mây",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60689_P_sock_1302yunyaoqingkongwa_b.webp"
    },
    {
      "id": "cloud-waltz-wings",
      "name": "Cloud Waltz Wings",
      "viName": "Cánh Đung Đưa Trời Mây",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60690_P_backdec_1901yunyaoqingkongyi_b.webp"
    },
    {
      "id": "cloud-waltz-parasol",
      "name": "Cloud Waltz Parasol",
      "viName": "Ô Đung Đưa Trời Mây",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60691_P_handheld_20yunyaoqingkongsan_b.webp"
    },
    {
      "id": "cloud-waltz-headband",
      "name": "Cloud Waltz Headband",
      "viName": "Băng Đô Đung Đưa Trời Mây",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60692_P_hat_1502yunyaoqingkongfagu_b.webp"
    },
    {
      "id": "cloud-waltz-eyes",
      "name": "Cloud Waltz Eyes",
      "viName": "Mắt Đung Đưa Trời Mây",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60693_P_eyes_2yunyaoqingkongtong_b.webp"
    },
    {
      "id": "sleepy-lullaby-hat",
      "name": "Sleepy Lullaby Hat",
      "viName": "Nón Đồng Dao Yên Giấc",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60710_P_hat_1501mianmiantongyaomao_b.webp"
    },
    {
      "id": "sleepy-lullaby-romper",
      "name": "Sleepy Lullaby Romper",
      "viName": "Bộ Đồng Dao Yên Giấc",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60711_P_dress_901mianmiantongyaofu_b.webp"
    },
    {
      "id": "sleepy-lullaby-gloves",
      "name": "Sleepy Lullaby Gloves",
      "viName": "Găng Tay Đồng Dao Yên Giấc",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60712_P_gloves_1401mianmiantongyaoshoutao_b.webp"
    },
    {
      "id": "sleepy-lullaby-shoes",
      "name": "Sleepy Lullaby Shoes",
      "viName": "Giày Đồng Dao Yên Giấc",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60713_P_shoes_1204mianmiantongyaofu_b.webp"
    },
    {
      "id": "sleepy-pastoral-hat",
      "name": "Sleepy Pastoral Hat",
      "viName": "Nón Mục Ca Yên Giấc",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60714_P_hat_1501mianmianmugemao_b.webp"
    },
    {
      "id": "sleepy-pastoral-romper",
      "name": "Sleepy Pastoral Romper",
      "viName": "Bộ Mục Ca Yên Giấc",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60715_P_dress_901mianmianmugefu_b.webp"
    },
    {
      "id": "sleepy-pastoral-gloves",
      "name": "Sleepy Pastoral Gloves",
      "viName": "Găng Tay Mục Ca Yên Giấc",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60716_P_gloves_1401mianmianmugeshoutao_b.webp"
    },
    {
      "id": "sleepy-pastoral-shoes",
      "name": "Sleepy Pastoral Shoes",
      "viName": "Giày Mục Ca Yên Giấc",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60717_P_shoes_1204mianmianmugexie_b.webp"
    },
    {
      "id": "mocha-casual-midi-skirt",
      "name": "Mocha Casual Midi Skirt",
      "viName": "Váy Dài Dạo Phố Nâu Cà Phê",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60744_P_bot_1102aziqunchushi_b.webp"
    },
    {
      "id": "blue-casual-midi-skirt",
      "name": "Blue Casual Midi Skirt",
      "viName": "Váy Dài Dạo Phố Xanh Lam",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60745_P_bot_1102aziqunhuanse1_b.webp"
    },
    {
      "id": "pea-green-casual-midi-skirt",
      "name": "Pea Green Casual Midi Skirt",
      "viName": "Váy Dài Dạo Phố Xanh Vỏ Đậu",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60746_P_bot_1102aziqunhuanse2_b.webp"
    },
    {
      "id": "pink-casual-midi-skirt",
      "name": "Pink Casual Midi Skirt",
      "viName": "Váy Dài Dạo Phố Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60747_P_bot_1102aziqunhuanse3_b.webp"
    },
    {
      "id": "ink-black-casual-midi-skirt",
      "name": "Ink Black Casual Midi Skirt",
      "viName": "Váy Dài Dạo Phố Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60748_P_bot_1102aziqunhuanse4_b.webp"
    },
    {
      "id": "simple-yellow-pleated-skirt",
      "name": "Simple Yellow Pleated Skirt",
      "viName": "Váy Xếp Ly Vàng Giản Dị",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60754_P_bot_1102baizhequnhuanse1_b.webp"
    },
    {
      "id": "classic-black-pleated-skirt",
      "name": "Classic Black Pleated Skirt",
      "viName": "Váy Xếp Ly Đen Kinh Điển",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60755_P_bot_1102baizhequnhuanse2_b.webp"
    },
    {
      "id": "elegant-purple-pleated-skirt",
      "name": "Elegant Purple Pleated Skirt",
      "viName": "Váy Xếp Ly Tím Nho Nhã",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60756_P_bot_1102baizhequnhuanse3_b.webp"
    },
    {
      "id": "brilliant-red-pleated-skirt",
      "name": "Brilliant Red Pleated Skirt",
      "viName": "Váy Xếp Ly Đỏ Bắt Mắt",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60757_P_bot_1102baizhequnhuanse4_b.webp"
    },
    {
      "id": "peach-pink-cuffed-t-shirt",
      "name": "Peach Pink Cuffed T-Shirt",
      "viName": "Áo Thun Xắn Tay Hồng Đào",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60759_P_top_1002banxiuhuanse1_b.webp"
    },
    {
      "id": "pea-green-cuffed-t-shirt",
      "name": "Pea Green Cuffed T-Shirt",
      "viName": "Áo Thun Xắn Tay Xanh Vỏ Đậu",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60760_P_top_1002banxiuhuanse2_b.webp"
    },
    {
      "id": "sky-blue-cuffed-t-shirt",
      "name": "Sky Blue Cuffed T-Shirt",
      "viName": "Áo Thun Xắn Tay Xanh Da Trời",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60761_P_top_1002banxiuhuanse3_b.webp"
    },
    {
      "id": "iris-purple-cuffed-t-shirt",
      "name": "Iris Purple Cuffed T-Shirt",
      "viName": "Áo Thun Xắn Tay Tím Diên Vĩ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60762_P_top_1002banxiuhuanse4_b.webp"
    },
    {
      "id": "black-baseball-jacket",
      "name": "Black Baseball Jacket",
      "viName": "Bộ Bóng Chày Đen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60763_P_top_1006bangqiufuhuanse1_b.webp"
    },
    {
      "id": "red-baseball-jacket",
      "name": "Red Baseball Jacket",
      "viName": "Bộ Bóng Chày Đỏ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60764_P_top_1006bangqiufuhuanse2_b.webp"
    },
    {
      "id": "blue-baseball-jacket",
      "name": "Blue Baseball Jacket",
      "viName": "Bộ Bóng Chày Lam",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60765_P_top_1006bangqiufuhuanse3_b.webp"
    },
    {
      "id": "pink-baseball-jacket",
      "name": "Pink Baseball Jacket",
      "viName": "Bộ Bóng Chày Hồng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60766_P_top_1006bangqiufuhuanse4_b.webp"
    },
    {
      "id": "pomegranate-red-pinafore-dress",
      "name": "Pomegranate Red Pinafore Dress",
      "viName": "Váy Yếm Đỏ Lựu",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60772_P_dress_902beidaiqunchushi_b.webp"
    },
    {
      "id": "navy-pinafore-dress",
      "name": "Navy Pinafore Dress",
      "viName": "Váy Yếm Xanh Navy",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60773_P_dress_902beidaiqunhuanse1_b.webp"
    },
    {
      "id": "mocha-brown-pinafore-dress",
      "name": "Mocha Brown Pinafore Dress",
      "viName": "Váy Yếm Nâu Cà Phê",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60774_P_dress_902beidaiqunhuanse2_b.webp"
    },
    {
      "id": "off-white-pinafore-dress",
      "name": "Off-White Pinafore Dress",
      "viName": "Váy Yếm Trắng Kem",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60775_P_dress_902beidaiqunhuanse3_b.webp"
    },
    {
      "id": "sky-blue-pinafore-dress",
      "name": "Sky Blue Pinafore Dress",
      "viName": "Váy Yếm Xanh Da Trời",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60776_P_dress_902beidaiqunhuanse4_b.webp"
    },
    {
      "id": "black-beret",
      "name": "Black Beret",
      "viName": "Mũ Beret Đen",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60783_P_hat_1501beileimaohuanse1_b.webp"
    },
    {
      "id": "red-beret",
      "name": "Red Beret",
      "viName": "Mũ Beret Đỏ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60784_P_hat_1501beileimaohuanse2_b.webp"
    },
    {
      "id": "yellow-beret",
      "name": "Yellow Beret",
      "viName": "Mũ Beret Vàng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60785_P_hat_1501beileimaohuanse3_b.webp"
    },
    {
      "id": "white-beret",
      "name": "White Beret",
      "viName": "Mũ Beret Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60786_P_hat_1501beileimaohuanse4_b.webp"
    },
    {
      "id": "blue-white-polka-dot-cami",
      "name": "Blue & White Polka Dot Cami",
      "viName": "Áo Hai Dây Chấm Bi Xanh Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60788_P_top_1001bodiandiaodaibeixinhuanse1_b.webp"
    },
    {
      "id": "teal-brown-polka-dot-cami",
      "name": "Teal & Brown Polka Dot Cami",
      "viName": "Áo Hai Dây Chấm Bi Xanh Nâu",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60789_P_top_1001bodiandiaodaibeixinhuanse2_b.webp"
    },
    {
      "id": "yellow-white-polka-dot-cami",
      "name": "Yellow & White Polka Dot Cami",
      "viName": "Áo Hai Dây Chấm Bi Vàng Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60790_P_top_1001bodiandiaodaibeixinhuanse3_b.webp"
    },
    {
      "id": "black-purple-polka-dot-cami",
      "name": "Black & Purple Polka Dot Cami",
      "viName": "Áo Hai Dây Chấm Bi Đen Tím",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60791_P_top_1001bodiandiaodaibeixinhuanse4_b.webp"
    },
    {
      "id": "gray-white-polka-dot-socks",
      "name": "Gray & White Polka Dot Socks",
      "viName": "Vớ Ngắn Chấm Bi Xám Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60793_P_sock_1304bodianduanwahuanse1_b.webp"
    },
    {
      "id": "green-white-polka-dot-socks",
      "name": "Green & White Polka Dot Socks",
      "viName": "Vớ Ngắn Chấm Bi Xanh Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60794_P_sock_1304bodianduanwahuanse2_b.webp"
    },
    {
      "id": "purple-polka-dot-socks",
      "name": "Purple Polka Dot Socks",
      "viName": "Vớ Ngắn Chấm Bi Tím",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60795_P_sock_1304bodianduanwahuanse3_b.webp"
    },
    {
      "id": "red-white-polka-dot-socks",
      "name": "Red & White Polka Dot Socks",
      "viName": "Vớ Ngắn Chấm Bi Đỏ Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60796_P_sock_1304bodianduanwahuanse4_b.webp"
    },
    {
      "id": "green-palm-print-shirt",
      "name": "Green Palm Print Shirt",
      "viName": "Áo Sơ Mi Hoa Dừa Xanh Lá",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60802_P_top_1003chenshanxiuxianchushi_b.webp"
    },
    {
      "id": "yellow-palm-print-shirt",
      "name": "Yellow Palm Print Shirt",
      "viName": "Áo Sơ Mi Hoa Dừa Vàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60803_P_top_1003chenshanxiuxianhuanse1_b.webp"
    },
    {
      "id": "blue-palm-print-shirt",
      "name": "Blue Palm Print Shirt",
      "viName": "Áo Sơ Mi Hoa Dừa Xanh Lam",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60804_P_top_1003chenshanxiuxianhuanse2_b.webp"
    },
    {
      "id": "dark-green-palm-print-shirt",
      "name": "Dark Green Palm Print Shirt",
      "viName": "Áo Sơ Mi Hoa Dừa Xanh Lục Đậm",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60805_P_top_1003chenshanxiuxianhuanse3_b.webp"
    },
    {
      "id": "pink-palm-print-shirt",
      "name": "Pink Palm Print Shirt",
      "viName": "Áo Sơ Mi Hoa Dừa Hồng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60806_P_top_1003chenshanxiuxianhuanse4_b.webp"
    },
    {
      "id": "green-shell-jacket",
      "name": "Green Shell Jacket",
      "viName": "Áo Khoác Gió Xanh Lá",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60808_P_top_1006chongfengyihuanse1_b.webp"
    },
    {
      "id": "purple-shell-jacket",
      "name": "Purple Shell Jacket",
      "viName": "Áo Khoác Gió Tím",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60809_P_top_1006chongfengyihuanse2_b.webp"
    },
    {
      "id": "blue-shell-jacket",
      "name": "Blue Shell Jacket",
      "viName": "Áo Khoác Gió Xanh Lam",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60810_P_top_1006chongfengyihuanse3_b.webp"
    },
    {
      "id": "yellow-shell-jacket",
      "name": "Yellow Shell Jacket",
      "viName": "Áo Khoác Gió Vàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60811_P_top_1006chongfengyihuanse4_b.webp"
    },
    {
      "id": "peach-pop-clogs",
      "name": "Peach Pop Clogs",
      "viName": "Dép Sục Đào Cola",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60832_P_shoes_1201dongdongxiechushi_b.webp"
    },
    {
      "id": "lemon-pop-clogs",
      "name": "Lemon Pop Clogs",
      "viName": "Dép Sục Chanh Cola",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60833_P_shoes_1201dongdongxiehuanse1_b.webp"
    },
    {
      "id": "summer-leaf-clogs",
      "name": "Summer Leaf Clogs",
      "viName": "Dép Sục Lá Mùa Hè",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60834_P_shoes_1201dongdongxiehuanse2_b.webp"
    },
    {
      "id": "eggplant-purple-clogs",
      "name": "Eggplant Purple Clogs",
      "viName": "Dép Sục Tím Cà",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60835_P_shoes_1201dongdongxiehuanse3_b.webp"
    },
    {
      "id": "cool-black-clogs",
      "name": "Cool Black Clogs",
      "viName": "Dép Sục Đen Ngầu",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60836_P_shoes_1201dongdongxiehuanse4_b.webp"
    },
    {
      "id": "red-mini-pencil-skirt",
      "name": "Red Mini Pencil Skirt",
      "viName": "Váy Ôm Body Đỏ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60842_P_bot_1101duanqunbaotunqunhuanse1_b.webp"
    },
    {
      "id": "yellow-mini-pencil-skirt",
      "name": "Yellow Mini Pencil Skirt",
      "viName": "Váy Ôm Body Vàng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60843_P_bot_1101duanqunbaotunqunhuanse2_b.webp"
    },
    {
      "id": "blue-mini-pencil-skirt",
      "name": "Blue Mini Pencil Skirt",
      "viName": "Váy Ôm Body Lam",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60844_P_bot_1101duanqunbaotunqunhuanse3_b.webp"
    },
    {
      "id": "black-mini-pencil-skirt",
      "name": "Black Mini Pencil Skirt",
      "viName": "Váy Ôm Body Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60845_P_bot_1101duanqunbaotunqunhuanse4_b.webp"
    },
    {
      "id": "blue-and-gold-triangle-earrings",
      "name": "Blue and Gold Triangle Earrings",
      "viName": "Khuyên Tai Tam Giác Lam Vàng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60861_P_eardec_21ershi4chushi_b.webp"
    },
    {
      "id": "black-and-gold-triangle-earrings",
      "name": "Black and Gold Triangle Earrings",
      "viName": "Khuyên Tai Tam Giác Đen Vàng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60862_P_eardec_21ershi4huanse1_b.webp"
    },
    {
      "id": "green-and-silver-triangle-earrings",
      "name": "Green and Silver Triangle Earrings",
      "viName": "Khuyên Tai Tam Giác Lục Bạc",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60863_P_eardec_21ershi4huanse2_b.webp"
    },
    {
      "id": "purple-and-silver-triangle-earrings",
      "name": "Purple and Silver Triangle Earrings",
      "viName": "Khuyên Tai Tam Giác Tím Bạc",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60864_P_eardec_21ershi4huanse3_b.webp"
    },
    {
      "id": "red-and-silver-triangle-earrings",
      "name": "Red and Silver Triangle Earrings",
      "viName": "Khuyên Tai Tam Giác Đỏ Bạc",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60865_P_eardec_21ershi4huanse4_b.webp"
    },
    {
      "id": "pink-platform-canvas-shoes",
      "name": "Pink Platform Canvas Shoes",
      "viName": "Giày Canvas Đế Dày Hồng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60887_P_shoes_1203fanbuxiehuanse1_b.webp"
    },
    {
      "id": "green-platform-canvas-shoes",
      "name": "Green Platform Canvas Shoes",
      "viName": "Giày Canvas Đế Dày Xanh Lá",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60888_P_shoes_1203fanbuxiehuanse2_b.webp"
    },
    {
      "id": "black-platform-canvas-shoes",
      "name": "Black Platform Canvas Shoes",
      "viName": "Giày Canvas Đế Dày Đen",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60889_P_shoes_1203fanbuxiehuanse3_b.webp"
    },
    {
      "id": "yellow-platform-canvas-shoes",
      "name": "Yellow Platform Canvas Shoes",
      "viName": "Giày Canvas Đế Dày Vàng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60890_P_shoes_1203fanbuxiehuanse4_b.webp"
    },
    {
      "id": "sleepy-bear-headband",
      "name": "Sleepy Bear Headband",
      "viName": "Băng Đô Gấu Ngủ Gật",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60892_P_hat_1502fengmixiongfaguhuanse1_b.webp"
    },
    {
      "id": "sweet-bear-headband",
      "name": "Sweet Bear Headband",
      "viName": "Băng Đô Gấu Ngây Thơ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60893_P_hat_1502fengmixiongfaguhuanse2_b.webp"
    },
    {
      "id": "surfer-bear-headband",
      "name": "Surfer Bear Headband",
      "viName": "Băng Đô Gấu Lướt Sóng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60894_P_hat_1502fengmixiongfaguhuanse3_b.webp"
    },
    {
      "id": "mystery-bear-headband",
      "name": "Mystery Bear Headband",
      "viName": "Băng Đô Gấu Bí Ẩn",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60895_P_hat_1502fengmixiongfaguhuanse4_b.webp"
    },
    {
      "id": "sleepy-bear-canvas-shoes",
      "name": "Sleepy Bear Canvas Shoes",
      "viName": "Giày Canvas Gấu Ngủ Gật",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60897_P_shoes_1201fengmixiongfanbuxiehuanse1_b.webp"
    },
    {
      "id": "sweet-bear-canvas-shoes",
      "name": "Sweet Bear Canvas Shoes",
      "viName": "Giày Canvas Gấu Ngây Thơ",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60898_P_shoes_1201fengmixiongfanbuxiehuanse2_b.webp"
    },
    {
      "id": "surfer-bear-canvas-shoes",
      "name": "Surfer Bear Canvas Shoes",
      "viName": "Giày Canvas Gấu Lướt Sóng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60899_P_shoes_1201fengmixiongfanbuxiehuanse3_b.webp"
    },
    {
      "id": "mystery-bear-canvas-shoes",
      "name": "Mystery Bear Canvas Shoes",
      "viName": "Giày Canvas Gấu Bí Ẩn",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60900_P_shoes_1201fengmixiongfanbuxiehuanse4_b.webp"
    },
    {
      "id": "sleepy-bear-hoodie",
      "name": "Sleepy Bear Hoodie",
      "viName": "Áo Hoodie Gấu Ngủ Gật",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60902_P_top_1004fengmixiongweiyihuanse1_b.webp"
    },
    {
      "id": "sweat-bear-hoodie",
      "name": "Sweat Bear Hoodie",
      "viName": "Áo Hoodie Gấu Ngây Thơ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60903_P_top_1004fengmixiongweiyihuanse2_b.webp"
    },
    {
      "id": "surfer-bear-hoodie",
      "name": "Surfer Bear Hoodie",
      "viName": "Áo Hoodie Gấu Lướt Sóng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60904_P_top_1004fengmixiongweiyihuanse3_b.webp"
    },
    {
      "id": "mystery-bear-hoodie",
      "name": "Mystery Bear Hoodie",
      "viName": "Áo Hoodie Gấu Bí Ẩn",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60905_P_top_1004fengmixiongweiyihuanse4_b.webp"
    },
    {
      "id": "classic-tan-trench-coat",
      "name": "Classic Tan Trench Coat",
      "viName": "Áo Trench Nâu Nhạt Cổ Điển",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60906_P_top_1006fengyiyouyachushi_b.webp"
    },
    {
      "id": "light-pink-trench-coat",
      "name": "Light Pink Trench Coat",
      "viName": "Áo Trench Hồng Nhẹ Nhàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60907_P_top_1006fengyiyouyahuanse1_b.webp"
    },
    {
      "id": "simple-gray-trench-coat",
      "name": "Simple Gray Trench Coat",
      "viName": "Áo Trench Xám Đơn Giản",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60908_P_top_1006fengyiyouyahuanse2_b.webp"
    },
    {
      "id": "elegant-blue-trench-coat",
      "name": "Elegant Blue Trench Coat",
      "viName": "Áo Trench Xanh Thanh Lịch",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60909_P_top_1006fengyiyouyahuanse3_b.webp"
    },
    {
      "id": "vintage-green-trench-coat",
      "name": "Vintage Green Trench Coat",
      "viName": "Áo Trench Xanh Lá Hoài Cổ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60910_P_top_1006fengyiyouyahuanse4_b.webp"
    },
    {
      "id": "white-towel-turban",
      "name": "White Towel Turban",
      "viName": "Mũ Tắm Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60911_P_hat_1501yumaochushi_b.webp"
    },
    {
      "id": "yellow-towel-turban",
      "name": "Yellow Towel Turban",
      "viName": "Mũ Tắm Vàng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60912_P_hat_1501yumaohuanse1_b.webp"
    },
    {
      "id": "teal-towel-turban",
      "name": "Teal Towel Turban",
      "viName": "Mũ Tắm Xanh Cổ Vịt",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60913_P_hat_1501yumaohuanse2_b.webp"
    },
    {
      "id": "purple-towel-turban",
      "name": "Purple Towel Turban",
      "viName": "Mũ Tắm Tím",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60914_P_hat_1501yumaohuanse3_b.webp"
    },
    {
      "id": "pink-towel-turban",
      "name": "Pink Towel Turban",
      "viName": "Mũ Tắm Hồng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60915_P_hat_1501yumaohuanse4_b.webp"
    },
    {
      "id": "red-plaid-pants",
      "name": "Red Plaid Pants",
      "viName": "Quần Caro Đỏ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60917_P_bot_1105gewenkuhuanse1_b.webp"
    },
    {
      "id": "pink-plaid-pants",
      "name": "Pink Plaid Pants",
      "viName": "Quần Caro Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60918_P_bot_1105gewenkuhuanse2_b.webp"
    },
    {
      "id": "blue-plaid-pants",
      "name": "Blue Plaid Pants",
      "viName": "Quần Caro Xanh Lam",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60919_P_bot_1105gewenkuhuanse3_b.webp"
    },
    {
      "id": "gray-plaid-pants",
      "name": "Gray Plaid Pants",
      "viName": "Quần Caro Xám",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60920_P_bot_1105gewenkuhuanse4_b.webp"
    },
    {
      "id": "blue-white-bow-headband",
      "name": "Blue & White Bow Headband",
      "viName": "Băng Đô Nơ Bướm Xanh Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60922_P_hat_1502hudiejiefaguhuanse1_b.webp"
    },
    {
      "id": "black-white-bow-headband",
      "name": "Black & White Bow Headband",
      "viName": "Băng Đô Nơ Bướm Đen Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60923_P_hat_1502hudiejiefaguhuanse2_b.webp"
    },
    {
      "id": "red-black-bow-headband",
      "name": "Red & Black Bow Headband",
      "viName": "Băng Đô Nơ Bướm Đỏ Đen",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60924_P_hat_1502hudiejiefaguhuanse3_b.webp"
    },
    {
      "id": "gray-white-bow-headband",
      "name": "Gray & White Bow Headband",
      "viName": "Băng Đô Nơ Bướm Xám Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60925_P_hat_1502hudiejiefaguhuanse4_b.webp"
    },
    {
      "id": "serene-blue-dress",
      "name": "Serene Blue Dress",
      "viName": "Đầm Xanh Yên Bình",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60927_P_dress_903jingdianlianyiqunhuanse1_b.webp"
    },
    {
      "id": "simple-gray-dress",
      "name": "Simple Gray Dress",
      "viName": "Đầm Xám Đơn Giản",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60928_P_dress_903jingdianlianyiqunhuanse2_b.webp"
    },
    {
      "id": "fresh-mint-dress",
      "name": "Fresh Mint Dress",
      "viName": "Đầm Bạc Hà Tươi Mát",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60929_P_dress_903jingdianlianyiqunhuanse3_b.webp"
    },
    {
      "id": "elegant-purple-dress",
      "name": "Elegant Purple Dress",
      "viName": "Đầm Tím Thanh Lịch",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60930_P_dress_903jingdianlianyiqunhuanse4_b.webp"
    },
    {
      "id": "pink-adhesive-bandage",
      "name": "Pink Adhesive Bandage",
      "viName": "Băng Cá Nhân Hồng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60932_P_moudec_17chuangketiehuanse1_b.webp"
    },
    {
      "id": "blue-adhesive-bandage",
      "name": "Blue Adhesive Bandage",
      "viName": "Băng Cá Nhân Xanh",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60933_P_moudec_17chuangketiehuanse2_b.webp"
    },
    {
      "id": "classic-adhesive-bandage",
      "name": "Classic Adhesive Bandage",
      "viName": "Băng Cá Nhân Cổ Điển",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60934_P_moudec_17chuangketiehuanse3_b.webp"
    },
    {
      "id": "purple-adhesive-bandage",
      "name": "Purple Adhesive Bandage",
      "viName": "Băng Cá Nhân Tím",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60935_P_moudec_17chuangketiehuanse4_b.webp"
    },
    {
      "id": "pink-ruffle-midi-skirt",
      "name": "Pink Ruffle Midi Skirt",
      "viName": "Váy Dài Viền Ren Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60937_P_bot_1102lansebanqunhuanse1_b.webp"
    },
    {
      "id": "yellow-ruffle-midi-skirt",
      "name": "Yellow Ruffle Midi Skirt",
      "viName": "Váy Dài Viền Ren Vàng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60938_P_bot_1102lansebanqunhuanse2_b.webp"
    },
    {
      "id": "red-ruffle-midi-skirt",
      "name": "Red Ruffle Midi Skirt",
      "viName": "Váy Dài Viền Ren Đỏ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60939_P_bot_1102lansebanqunhuanse3_b.webp"
    },
    {
      "id": "white-ruffle-midi-skirt",
      "name": "White Ruffle Midi Skirt",
      "viName": "Váy Dài Viền Ren Trắng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60940_P_bot_1102lansebanqunhuanse4_b.webp"
    },
    {
      "id": "classic-blue-basketball-jersey",
      "name": "Classic Blue Basketball Jersey",
      "viName": "Bộ Bóng Rổ Lam Kinh Điển",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60941_P_top_1002lanqiufuhuanse3_b.webp"
    },
    {
      "id": "classic-green-basketball-jersey",
      "name": "Classic Green Basketball Jersey",
      "viName": "Bộ Bóng Rổ Lục Kinh Điển",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60942_P_top_1002lanqiufuhuanse1_b.webp"
    },
    {
      "id": "trendy-pink-basketball-jersey",
      "name": "Trendy Pink Basketball Jersey",
      "viName": "Bộ Bóng Rổ Hồng Sành Điệu",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60943_P_top_1002lanqiufuhuanse2_b.webp"
    },
    {
      "id": "classic-black-and-white-basketball-jersey",
      "name": "Classic Black and White Basketball Jersey",
      "viName": "Bộ Bóng Rổ Đen Trắng Kinh Điển",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60944_P_top_1002lanqiufuhuanse4_b.webp"
    },
    {
      "id": "white-utility-jumpsuit",
      "name": "White Utility Jumpsuit",
      "viName": "Jumpsuit Túi Hộp Trắng",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60945_P_dress_901liantigongzhuangchushi_b.webp"
    },
    {
      "id": "blue-utility-jumpsuit",
      "name": "Blue Utility Jumpsuit",
      "viName": "Jumpsuit Túi Hộp Xanh Lam",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60946_P_dress_901liantigongzhuanghuanse1_b.webp"
    },
    {
      "id": "pink-utility-jumpsuit",
      "name": "Pink Utility Jumpsuit",
      "viName": "Jumpsuit Túi Hộp Hồng",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60947_P_dress_901liantigongzhuanghuanse2_b.webp"
    },
    {
      "id": "orange-utility-jumpsuit",
      "name": "Orange Utility Jumpsuit",
      "viName": "Jumpsuit Túi Hộp Cam",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60948_P_dress_901liantigongzhuanghuanse3_b.webp"
    },
    {
      "id": "green-utility-jumpsuit",
      "name": "Green Utility Jumpsuit",
      "viName": "Jumpsuit Túi Hộp Xanh Lá",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60949_P_dress_901liantigongzhuanghuanse4_b.webp"
    },
    {
      "id": "chic-pink-cat-eye-sunglasses",
      "name": "Chic Pink Cat-Eye Sunglasses",
      "viName": "Kính Râm Mắt Mèo Hồng Thời Trang",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60961_P_eyedec_16maoyanmojinghuanse1_b.webp"
    },
    {
      "id": "chic-yellow-cat-eye-sunglasses",
      "name": "Chic Yellow Cat-Eye Sunglasses",
      "viName": "Kính Râm Mắt Mèo Vàng Thời Trang",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60962_P_eyedec_16maoyanmojinghuanse2_b.webp"
    },
    {
      "id": "chic-green-cat-eye-sunglasses",
      "name": "Chic Green Cat-Eye Sunglasses",
      "viName": "Kính Râm Mắt Mèo Xanh Thời Trang",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60963_P_eyedec_16maoyanmojinghuanse3_b.webp"
    },
    {
      "id": "chic-purple-cat-eye-sunglasses",
      "name": "Chic Purple Cat-Eye Sunglasses",
      "viName": "Kính Râm Mắt Mèo Tím Thời Trang",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60964_P_eyedec_16maoyanmojinghuanse4_b.webp"
    },
    {
      "id": "white-turtleneck-sweater",
      "name": "White Turtleneck Sweater",
      "viName": "Áo Len Cổ Lọ Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60965_P_top_1005maoyigaolingchushi_b.webp"
    },
    {
      "id": "yellow-turtleneck-sweater",
      "name": "Yellow Turtleneck Sweater",
      "viName": "Áo Len Cổ Lọ Vàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60966_P_top_1005maoyigaolinghuanse1_b.webp"
    },
    {
      "id": "red-turtleneck-sweater",
      "name": "Red Turtleneck Sweater",
      "viName": "Áo Len Cổ Lọ Đỏ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60967_P_top_1005maoyigaolinghuanse2_b.webp"
    },
    {
      "id": "blue-turtleneck-sweater",
      "name": "Blue Turtleneck Sweater",
      "viName": "Áo Len Cổ Lọ Lam",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60968_P_top_1005maoyigaolinghuanse3_b.webp"
    },
    {
      "id": "black-turtleneck-sweater",
      "name": "Black Turtleneck Sweater",
      "viName": "Áo Len Cổ Lọ Đen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60969_P_top_1005maoyigaolinghuanse4_b.webp"
    },
    {
      "id": "gray-puffer-coat",
      "name": "Gray Puffer Coat",
      "viName": "Áo Phao Dáng Dài Xám",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60970_P_top_1006changyurongfuchushi_b.webp"
    },
    {
      "id": "black-puffer-coat",
      "name": "Black Puffer Coat",
      "viName": "Áo Phao Dáng Dài Đen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60971_P_top_1006changyurongfuhuanse1_b.webp"
    },
    {
      "id": "blue-puffer-coat",
      "name": "Blue Puffer Coat",
      "viName": "Áo Phao Dáng Dài Xanh Lam",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60972_P_top_1006changyurongfuhuanse2_b.webp"
    },
    {
      "id": "pink-puffer-coat",
      "name": "Pink Puffer Coat",
      "viName": "Áo Phao Dáng Dài Hồng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60973_P_top_1006changyurongfuhuanse3_b.webp"
    },
    {
      "id": "white-puffer-coat",
      "name": "White Puffer Coat",
      "viName": "Áo Phao Dáng Dài Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60974_P_top_1006changyurongfuhuanse4_b.webp"
    },
    {
      "id": "edgy-denim-overalls",
      "name": "Edgy Denim Overalls",
      "viName": "Quần Yếm Denim Phá Cách",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60981_P_dress_901niuzaibeidaikuhuanse1_b.webp"
    },
    {
      "id": "peppy-denim-overalls",
      "name": "Peppy Denim Overalls",
      "viName": "Quần Yếm Denim Năng Động",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60982_P_dress_901niuzaibeidaikuhuanse2_b.webp"
    },
    {
      "id": "striking-denim-overalls",
      "name": "Striking Denim Overalls",
      "viName": "Quần Yếm Denim Nổi Bật",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60983_P_dress_901niuzaibeidaikuhuanse3_b.webp"
    },
    {
      "id": "low-key-denim-overalls",
      "name": "Low-Key Denim Overalls",
      "viName": "Quần Yếm Denim Giản Dị",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60984_P_dress_901niuzaibeidaikuhuanse4_b.webp"
    },
    {
      "id": "yellow-denim-shorts",
      "name": "Yellow Denim Shorts",
      "viName": "Quần Ngắn Denim Vàng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60986_P_bot_1103niuzaiduankuhuanse1_b.webp"
    },
    {
      "id": "pink-denim-shorts",
      "name": "Pink Denim Shorts",
      "viName": "Quần Ngắn Denim Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60987_P_bot_1103niuzaiduankuhuanse2_b.webp"
    },
    {
      "id": "brown-denim-shorts",
      "name": "Brown Denim Shorts",
      "viName": "Quần Ngắn Denim Nâu",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60988_P_bot_1103niuzaiduankuhuanse3_b.webp"
    },
    {
      "id": "black-denim-shorts",
      "name": "Black Denim Shorts",
      "viName": "Quần Ngắn Denim Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60989_P_bot_1103niuzaiduankuhuanse4_b.webp"
    },
    {
      "id": "navy-skinny-jeans",
      "name": "Navy Skinny Jeans",
      "viName": "Quần Bút Chì Xanh Navi",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60995_P_bot_1105qianbikuchushi_b.webp"
    },
    {
      "id": "light-blue-skinny-jeans",
      "name": "Light Blue Skinny Jeans",
      "viName": "Quần Bút Chì Lam Nhạt",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60996_P_bot_1105qianbikuhuanse1_b.webp"
    },
    {
      "id": "pink-skinny-jeans",
      "name": "Pink Skinny Jeans",
      "viName": "Quần Bút Chì Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60997_P_bot_1105qianbikuhuanse2_b.webp"
    },
    {
      "id": "white-skinny-jeans",
      "name": "White Skinny Jeans",
      "viName": "Quần Bút Chì Trắng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60998_P_bot_1105qianbikuhuanse3_b.webp"
    },
    {
      "id": "black-skinny-jeans",
      "name": "Black Skinny Jeans",
      "viName": "Quần Bút Chì Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/60999_P_bot_1105qianbikuhuanse4_b.webp"
    },
    {
      "id": "fresh-green-flip-flops",
      "name": "Fresh Green Flip-Flops",
      "viName": "Dép Xỏ Ngón Xanh Tươi Mát",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61016_P_shoes_1201renzituohuanse1_b.webp"
    },
    {
      "id": "pastel-pink-flip-flops",
      "name": "Pastel Pink Flip-Flops",
      "viName": "Dép Xỏ Ngón Hồng Pastel",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61017_P_shoes_1201renzituohuanse2_b.webp"
    },
    {
      "id": "elegant-purple-flip-flops",
      "name": "Elegant Purple Flip-Flops",
      "viName": "Dép Xỏ Ngón Tím Thanh Lịch",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61018_P_shoes_1201renzituohuanse3_b.webp"
    },
    {
      "id": "classic-black-flip-flops",
      "name": "Classic Black Flip-Flops",
      "viName": "Dép Xỏ Ngón Đen Cổ Điển",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61019_P_shoes_1201renzituohuanse4_b.webp"
    },
    {
      "id": "blue-winter-gloves",
      "name": "Blue Winter Gloves",
      "viName": "Găng Tay Giữ Ấm Xanh Lam",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61025_P_gloves_1401shoutaohoudongtianchushi_b.webp"
    },
    {
      "id": "pink-winter-gloves",
      "name": "Pink Winter Gloves",
      "viName": "Găng Tay Giữ Ấm Hồng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61026_P_gloves_1401shoutaohoudongtianhuanse1_b.webp"
    },
    {
      "id": "beige-winter-gloves",
      "name": "Beige Winter Gloves",
      "viName": "Găng Tay Giữ Ấm Màu Be",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61027_P_gloves_1401shoutaohoudongtianhuanse2_b.webp"
    },
    {
      "id": "gray-winter-gloves",
      "name": "Gray Winter Gloves",
      "viName": "Găng Tay Giữ Ấm Xám",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61028_P_gloves_1401shoutaohoudongtianhuanse3_b.webp"
    },
    {
      "id": "brown-winter-gloves",
      "name": "Brown Winter Gloves",
      "viName": "Găng Tay Giữ Ấm Nâu",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61029_P_gloves_1401shoutaohoudongtianhuanse4_b.webp"
    },
    {
      "id": "black-joggers",
      "name": "Black Joggers",
      "viName": "Quần Thể Thao Bo Ống Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61030_P_bot_1105shoutuiyundongkuchushi_b.webp"
    },
    {
      "id": "dark-blue-joggers",
      "name": "Dark Blue Joggers",
      "viName": "Quần Thể Thao Bo Ống Lam Đậm",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61031_P_bot_1105shoutuiyundongkuhuanse1_b.webp"
    },
    {
      "id": "light-blue-joggers",
      "name": "Light Blue Joggers",
      "viName": "Quần Thể Thao Bo Ống Lam Nhạt",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61032_P_bot_1105shoutuiyundongkuhuanse2_b.webp"
    },
    {
      "id": "red-joggers",
      "name": "Red Joggers",
      "viName": "Quần Thể Thao Bo Ống Đỏ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61033_P_bot_1105shoutuiyundongkuhuanse3_b.webp"
    },
    {
      "id": "pink-joggers",
      "name": "Pink Joggers",
      "viName": "Quần Thể Thao Bo Ống Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61034_P_bot_1105shoutuiyundongkuhuanse4_b.webp"
    },
    {
      "id": "yellow-fleece-pajama-pants",
      "name": "Yellow Fleece Pajama Pants",
      "viName": "Quần Ngủ Nỉ Ấm Vàng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61035_P_bot_1104shuikudongtianchushi_b.webp"
    },
    {
      "id": "black-fleece-pajama-pants",
      "name": "Black Fleece Pajama Pants",
      "viName": "Quần Ngủ Nỉ Ấm Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61036_P_bot_1104shuikudongtianhuanse1_b.webp"
    },
    {
      "id": "blue-fleece-pajama-pants",
      "name": "Blue Fleece Pajama Pants",
      "viName": "Quần Ngủ Nỉ Ấm Xanh Lam",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61037_P_bot_1104shuikudongtianhuanse2_b.webp"
    },
    {
      "id": "pink-fleece-pajama-pants",
      "name": "Pink Fleece Pajama Pants",
      "viName": "Quần Ngủ Nỉ Ấm Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61038_P_bot_1104shuikudongtianhuanse3_b.webp"
    },
    {
      "id": "gray-fleece-pajama-pants",
      "name": "Gray Fleece Pajama Pants",
      "viName": "Quần Ngủ Nỉ Ấm Xám",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61039_P_bot_1104shuikudongtianhuanse4_b.webp"
    },
    {
      "id": "yellow-and-white-fleece-pajama-top",
      "name": "Yellow and White Fleece Pajama Top",
      "viName": "Đồ Ngủ Nỉ Ấm Vàng Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61040_P_top_1006shuiyidongtianchushi_b.webp"
    },
    {
      "id": "black-and-white-fleece-pajama-top",
      "name": "Black and White Fleece Pajama Top",
      "viName": "Đồ Ngủ Nỉ Ấm Đen Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61041_P_top_1006shuiyidongtianhuanse1_b.webp"
    },
    {
      "id": "blue-and-white-fleece-pajama-top",
      "name": "Blue and White Fleece Pajama Top",
      "viName": "Đồ Ngủ Nỉ Ấm Lam Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61042_P_top_1006shuiyidongtianhuanse2_b.webp"
    },
    {
      "id": "pink-and-white-fleece-pajama-top",
      "name": "Pink and White Fleece Pajama Top",
      "viName": "Đồ Ngủ Nỉ Ấm Hồng Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61043_P_top_1006shuiyidongtianhuanse3_b.webp"
    },
    {
      "id": "gray-and-white-fleece-pajama-top",
      "name": "Gray and White Fleece Pajama Top",
      "viName": "Đồ Ngủ Nỉ Ấm Xám Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61044_P_top_1006shuiyidongtianhuanse4_b.webp"
    },
    {
      "id": "black-white-striped-socks",
      "name": "Black & White Striped Socks",
      "viName": "Vớ Sọc Đen Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61051_P_sock_1307tiaowenchangwahuanse1_b.webp"
    },
    {
      "id": "pink-white-striped-socks",
      "name": "Pink & White Striped Socks",
      "viName": "Vớ Sọc Hồng Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61052_P_sock_1307tiaowenchangwahuanse2_b.webp"
    },
    {
      "id": "red-white-striped-socks",
      "name": "Red & White Striped Socks",
      "viName": "Vớ Sọc Đỏ Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61053_P_sock_1307tiaowenchangwahuanse3_b.webp"
    },
    {
      "id": "blue-white-striped-knee-socks",
      "name": "Blue & White Striped Knee Socks",
      "viName": "Vớ Sọc Xanh Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61054_P_sock_1307tiaowenchangwahuanse4_b.webp"
    },
    {
      "id": "blue-white-striped-ankle-socks",
      "name": "Blue & White Striped Ankle Socks",
      "viName": "Vớ Ngắn Sọc Xanh Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61056_P_sock_1301tiaowenduanwahuanse1_b.webp"
    },
    {
      "id": "yellow-white-striped-ankle-socks",
      "name": "Yellow & White Striped Ankle Socks",
      "viName": "Vớ Ngắn Sọc Vàng Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61057_P_sock_1301tiaowenduanwahuanse2_b.webp"
    },
    {
      "id": "pink-white-striped-ankle-socks",
      "name": "Pink & White Striped Ankle Socks",
      "viName": "Vớ Ngắn Sọc Hồng Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61058_P_sock_1301tiaowenduanwahuanse3_b.webp"
    },
    {
      "id": "gray-white-striped-ankle-socks",
      "name": "Gray & White Striped Ankle Socks",
      "viName": "Vớ Ngắn Sọc Xám Trắng",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61059_P_sock_1301tiaowenduanwahuanse4_b.webp"
    },
    {
      "id": "mint-headphones",
      "name": "Mint Headphones",
      "viName": "Headphones Bạc Hà",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61061_P_hat_1502toudaierjihuanse1_b.webp"
    },
    {
      "id": "pink-headphones",
      "name": "Pink Headphones",
      "viName": "Headphones Hồng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61062_P_hat_1502toudaierjihuanse2_b.webp"
    },
    {
      "id": "red-headphones",
      "name": "Red Headphones",
      "viName": "Headphones Đỏ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61063_P_hat_1502toudaierjihuanse3_b.webp"
    },
    {
      "id": "yellow-headphones",
      "name": "Yellow Headphones",
      "viName": "Headphones Vàng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61064_P_hat_1502toudaierjihuanse4_b.webp"
    },
    {
      "id": "yellow-fuzzy-slippers",
      "name": "Yellow Fuzzy Slippers",
      "viName": "Dép Nỉ Ấm Vàng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61065_P_shoes_1201tuoxiedongtianchushi_b.webp"
    },
    {
      "id": "black-fuzzy-slippers",
      "name": "Black Fuzzy Slippers",
      "viName": "Dép Nỉ Ấm Đen",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61066_P_shoes_1201tuoxiedongtianhuanse1_b.webp"
    },
    {
      "id": "blue-fuzzy-slippers",
      "name": "Blue Fuzzy Slippers",
      "viName": "Dép Nỉ Ấm Xanh Lam",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61067_P_shoes_1201tuoxiedongtianhuanse2_b.webp"
    },
    {
      "id": "pink-fuzzy-slippers",
      "name": "Pink Fuzzy Slippers",
      "viName": "Dép Nỉ Ấm Hồng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61068_P_shoes_1201tuoxiedongtianhuanse3_b.webp"
    },
    {
      "id": "gray-fuzzy-slippers",
      "name": "Gray Fuzzy Slippers",
      "viName": "Dép Nỉ Ấm Xám",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61069_P_shoes_1201tuoxiedongtianhuanse4_b.webp"
    },
    {
      "id": "red-and-blue-collared-sweatshirt",
      "name": "Red and Blue Collared Sweatshirt",
      "viName": "Áo Hoodie Cổ Lật Đỏ Xanh",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61070_P_top_1004weiyiyoulinghuanse3_b.webp"
    },
    {
      "id": "green-collared-sweatshirt",
      "name": "Green Collared Sweatshirt",
      "viName": "Áo Hoodie Cổ Lật Lục",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61071_P_top_1004weiyiyoulinghuanse1_b.webp"
    },
    {
      "id": "blue-collared-sweatshirt",
      "name": "Blue Collared Sweatshirt",
      "viName": "Áo Hoodie Cổ Lật Lam",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61072_P_top_1004weiyiyoulinghuanse2_b.webp"
    },
    {
      "id": "pink-and-purple-collared-sweatshirt",
      "name": "Pink and Purple Collared Sweatshirt",
      "viName": "Áo Hoodie Cổ Lật Hồng Tím",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61073_P_top_1004weiyiyoulinghuanse4_b.webp"
    },
    {
      "id": "pink-layered-top",
      "name": "Pink Layered Top",
      "viName": "Áo Phối Lớp Hồng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61074_P_top_1004weiyiyuanlingjialiangjianhuanse1_b.webp"
    },
    {
      "id": "black-layered-top",
      "name": "Black Layered Top",
      "viName": "Áo Phối Lớp Đen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61075_P_top_1004weiyiyuanlingjialiangjianhuanse2_b.webp"
    },
    {
      "id": "blue-layered-top",
      "name": "Blue Layered Top",
      "viName": "Áo Phối Lớp Lam",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61076_P_top_1004weiyiyuanlingjialiangjianhuanse3_b.webp"
    },
    {
      "id": "yellow-layered-top",
      "name": "Yellow Layered Top",
      "viName": "Áo Phối Lớp Vàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61077_P_top_1004weiyiyuanlingjialiangjianhuanse4_b.webp"
    },
    {
      "id": "gray-sports-shorts",
      "name": "Gray Sports Shorts",
      "viName": "Quần Ngắn Thể Thao Xám",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61078_P_bot_1103wufenyundongduankuchushi_b.webp"
    },
    {
      "id": "yellow-sports-shorts",
      "name": "Yellow Sports Shorts",
      "viName": "Quần Ngắn Thể Thao Vàng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61079_P_bot_1103wufenyundongduankuhuanse1_b.webp"
    },
    {
      "id": "red-sports-shorts",
      "name": "Red Sports Shorts",
      "viName": "Quần Ngắn Thể Thao Đỏ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61080_P_bot_1103wufenyundongduankuhuanse2_b.webp"
    },
    {
      "id": "pink-sports-shorts",
      "name": "Pink Sports Shorts",
      "viName": "Quần Ngắn Thể Thao Hồng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61081_P_bot_1103wufenyundongduankuhuanse3_b.webp"
    },
    {
      "id": "blue-sports-shorts",
      "name": "Blue Sports Shorts",
      "viName": "Quần Ngắn Thể Thao Xanh Lam",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61082_P_bot_1103wufenyundongduankuhuanse4_b.webp"
    },
    {
      "id": "gray-suit-vest",
      "name": "Gray Suit Vest",
      "viName": "Áo Gi-lê Vest Xám",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61083_P_top_1006xizhuangmajiahuanse2_b.webp"
    },
    {
      "id": "black-suit-vest",
      "name": "Black Suit Vest",
      "viName": "Áo Gi-lê Vest Đen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61084_P_top_1006xizhuangmajiahuanse1_b.webp"
    },
    {
      "id": "white-suit-vest",
      "name": "White Suit Vest",
      "viName": "Áo Gi-lê Vest Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61085_P_top_1006xizhuangmajiahuanse3_b.webp"
    },
    {
      "id": "green-suit-vest",
      "name": "Green Suit Vest",
      "viName": "Áo Gi-lê Vest Lục",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61086_P_top_1006xizhuangmajiahuanse4_b.webp"
    },
    {
      "id": "gray-suit-jacket",
      "name": "Gray Suit Jacket",
      "viName": "Áo Khoác Vest Xám",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61087_P_top_1006xizhuangxikouhuanse2_b.webp"
    },
    {
      "id": "black-suit-jacket",
      "name": "Black Suit Jacket",
      "viName": "Áo Khoác Vest Đen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61088_P_top_1006xizhuangxikouhuanse1_b.webp"
    },
    {
      "id": "camel-pinstripe-suit-jacket",
      "name": "Camel Pinstripe Suit Jacket",
      "viName": "Vest Sọc Nâu Nhạt",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61089_P_top_1006xizhuangxikouhuanse3_b.webp"
    },
    {
      "id": "red-suit-jacket",
      "name": "Red Suit Jacket",
      "viName": "Áo Khoác Vest Đỏ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61090_P_top_1006xizhuangxikouhuanse4_b.webp"
    },
    {
      "id": "gray-suit-pants",
      "name": "Gray Suit Pants",
      "viName": "Quần Vest Xám",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61091_P_bot_1105xizhuangkuzhanghuanse2_b.webp"
    },
    {
      "id": "black-suit-pants",
      "name": "Black Suit Pants",
      "viName": "Quần Vest Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61092_P_bot_1105xizhuangkuzhanghuanse1_b.webp"
    },
    {
      "id": "camel-pinstripe-suit-pants",
      "name": "Camel Pinstripe Suit Pants",
      "viName": "Quần Vest Sọc Nâu Nhạt",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61093_P_bot_1105xizhuangkuzhanghuanse3_b.webp"
    },
    {
      "id": "red-suit-pants",
      "name": "Red Suit Pants",
      "viName": "Quần Vest Đỏ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61094_P_bot_1105xizhuangkuzhanghuanse4_b.webp"
    },
    {
      "id": "black-cargo-shorts",
      "name": "Black Cargo Shorts",
      "viName": "Quần Ngắn Túi Hộp Đen",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61101_P_bot_1104xiuxianduankuhuanse1_b.webp"
    },
    {
      "id": "blue-cargo-shorts",
      "name": "Blue Cargo Shorts",
      "viName": "Quần Ngắn Túi Hộp Lam",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61102_P_bot_1104xiuxianduankuhuanse2_b.webp"
    },
    {
      "id": "red-cargo-shorts",
      "name": "Red Cargo Shorts",
      "viName": "Quần Ngắn Túi Hộp Đỏ",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61103_P_bot_1104xiuxianduankuhuanse3_b.webp"
    },
    {
      "id": "navy-cargo-shorts",
      "name": "Navy Cargo Shorts",
      "viName": "Quần Ngắn Túi Hộp Lam Đậm",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61104_P_bot_1104xiuxianduankuhuanse4_b.webp"
    },
    {
      "id": "preppy-chic-shirt",
      "name": "Preppy Chic Shirt",
      "viName": "Sơ Mi Xu Hướng Preppy",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61106_P_top_1003xueyuanchenyihuanse1_b.webp"
    },
    {
      "id": "preppy-black-shirt",
      "name": "Preppy Black Shirt",
      "viName": "Sơ Mi Đen Preppy",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61107_P_top_1003xueyuanchenyihuanse2_b.webp"
    },
    {
      "id": "preppy-blue-shirt",
      "name": "Preppy Blue Shirt",
      "viName": "Sơ Mi Lam Preppy",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61108_P_top_1003xueyuanchenyihuanse3_b.webp"
    },
    {
      "id": "preppy-green-shirt",
      "name": "Preppy Green Shirt",
      "viName": "Sơ Mi Lục Preppy",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61109_P_top_1003xueyuanchenyihuanse4_b.webp"
    },
    {
      "id": "preppy-pink-plaid-skirt",
      "name": "Preppy Pink Plaid Skirt",
      "viName": "Váy Caro Hồng Preppy",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61111_P_bot_1101xueyuanduanqunhuanse1_b.webp"
    },
    {
      "id": "preppy-green-plaid-skirt",
      "name": "Preppy Green Plaid Skirt",
      "viName": "Váy Caro Lục Preppy",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61112_P_bot_1101xueyuanduanqunhuanse2_b.webp"
    },
    {
      "id": "preppy-navy-plaid-skirt",
      "name": "Preppy Navy Plaid Skirt",
      "viName": "Váy Caro Lam Đậm Preppy",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61113_P_bot_1101xueyuanduanqunhuanse3_b.webp"
    },
    {
      "id": "preppy-light-blue-plaid-skirt",
      "name": "Preppy Light Blue Plaid Skirt",
      "viName": "Váy Caro Lam Nhạt Preppy",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61114_P_bot_1101xueyuanduanqunhuanse4_b.webp"
    },
    {
      "id": "preppy-yellow-ribbed-socks",
      "name": "Preppy Yellow Ribbed Socks",
      "viName": "Vớ Sọc Vàng Preppy",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61116_P_sock_1304xueyuanduanwahuanse1_b.webp"
    },
    {
      "id": "preppy-red-ribbed-socks",
      "name": "Preppy Red Ribbed Socks",
      "viName": "Vớ Sọc Đỏ Preppy",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61117_P_sock_1304xueyuanduanwahuanse2_b.webp"
    },
    {
      "id": "preppy-blue-ribbed-socks",
      "name": "Preppy Blue Ribbed Socks",
      "viName": "Vớ Sọc Lam Preppy",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61118_P_sock_1304xueyuanduanwahuanse3_b.webp"
    },
    {
      "id": "preppy-pink-ribbed-socks",
      "name": "Preppy Pink Ribbed Socks",
      "viName": "Vớ Sọc Hồng Preppy",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61119_P_sock_1304xueyuanduanwahuanse4_b.webp"
    },
    {
      "id": "preppy-dark-brown-loafers",
      "name": "Preppy Dark Brown Loafers",
      "viName": "Giày Da Preppy Nâu Đậm",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61121_P_shoes_1202xueyuanpixiehuanse1_b.webp"
    },
    {
      "id": "preppy-red-loafers",
      "name": "Preppy Red Loafers",
      "viName": "Giày Da Preppy Đỏ",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61122_P_shoes_1202xueyuanpixiehuanse2_b.webp"
    },
    {
      "id": "preppy-light-brown-loafers",
      "name": "Preppy Light Brown Loafers",
      "viName": "Giày Da Preppy Nâu Nhạt",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61123_P_shoes_1202xueyuanpixiehuanse3_b.webp"
    },
    {
      "id": "preppy-white-loafers",
      "name": "Preppy White Loafers",
      "viName": "Giày Da Preppy Trắng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61124_P_shoes_1202xueyuanpixiehuanse4_b.webp"
    },
    {
      "id": "classic-snow-boots",
      "name": "Classic Snow Boots",
      "viName": "Bốt Đi Tuyết Cổ Điển",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61125_P_shoes_1204xuedixuechushi_b.webp"
    },
    {
      "id": "pink-snow-boots",
      "name": "Pink Snow Boots",
      "viName": "Bốt Đi Tuyết Hồng",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61126_P_shoes_1204xuedixuehuanse1_b.webp"
    },
    {
      "id": "black-snow-boots",
      "name": "Black Snow Boots",
      "viName": "Bốt Đi Tuyết Đen",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61127_P_shoes_1204xuedixuehuanse2_b.webp"
    },
    {
      "id": "gray-snow-boots",
      "name": "Gray Snow Boots",
      "viName": "Bốt Đi Tuyết Xám",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61128_P_shoes_1204xuedixuehuanse3_b.webp"
    },
    {
      "id": "blue-snow-boots",
      "name": "Blue Snow Boots",
      "viName": "Bốt Đi Tuyết Xanh Lam",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61129_P_shoes_1204xuedixuehuanse4_b.webp"
    },
    {
      "id": "yellow-fleece-sleep-mask",
      "name": "Yellow Fleece Sleep Mask",
      "viName": "Bịt Mắt Nỉ Ấm Vàng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61130_P_eyedec_16yanzhaochushi_b.webp"
    },
    {
      "id": "black-fleece-sleep-mask",
      "name": "Black Fleece Sleep Mask",
      "viName": "Bịt Mắt Nỉ Ấm Đen",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61131_P_eyedec_16yanzhaohuanse1_b.webp"
    },
    {
      "id": "blue-fleece-sleep-mask",
      "name": "Blue Fleece Sleep Mask",
      "viName": "Bịt Mắt Nỉ Ấm Xanh Lam",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61132_P_eyedec_16yanzhaohuanse2_b.webp"
    },
    {
      "id": "pink-fleece-sleep-mask",
      "name": "Pink Fleece Sleep Mask",
      "viName": "Bịt Mắt Nỉ Ấm Hồng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61133_P_eyedec_16yanzhaohuanse3_b.webp"
    },
    {
      "id": "gray-fleece-sleep-mask",
      "name": "Gray Fleece Sleep Mask",
      "viName": "Bịt Mắt Nỉ Ấm Xám",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61134_P_eyedec_16yanzhaohuanse4_b.webp"
    },
    {
      "id": "light-blue-puffer-jacket",
      "name": "Light Blue Puffer Jacket",
      "viName": "Áo Khoác Lông Vũ Ngắn Lam Nhạt",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61140_P_top_1006yurongfuduanhuanse2_b.webp"
    },
    {
      "id": "black-puffer-jacket",
      "name": "Black Puffer Jacket",
      "viName": "Áo Khoác Lông Vũ Ngắn Đen",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61141_P_top_1006yurongfuduanhuanse1_b.webp"
    },
    {
      "id": "white-puffer-jacket",
      "name": "White Puffer Jacket",
      "viName": "Áo Khoác Lông Vũ Ngắn Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61142_P_top_1006yurongfuduanhuanse3_b.webp"
    },
    {
      "id": "yellow-puffer-jacket",
      "name": "Yellow Puffer Jacket",
      "viName": "Áo Khoác Lông Vũ Vàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61143_P_top_1006yurongfuduanhuanse4_b.webp"
    },
    {
      "id": "black-and-white-track-jacket",
      "name": "Black and White Track Jacket",
      "viName": "Áo Khoác Thể Thao Đen Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61144_P_top_1006yundongfuchushi_b.webp"
    },
    {
      "id": "dark-blue-track-jacket",
      "name": "Dark Blue Track Jacket",
      "viName": "Áo Khoác Thể Thao Lam Đậm",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61145_P_top_1006yundongfuhuanse1_b.webp"
    },
    {
      "id": "blue-and-white-track-jacket",
      "name": "Blue and White Track Jacket",
      "viName": "Áo Khoác Thể Thao Lam Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61146_P_top_1006yundongfuhuanse2_b.webp"
    },
    {
      "id": "red-track-jacket",
      "name": "Red Track Jacket",
      "viName": "Áo Khoác Thể Thao Đỏ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61147_P_top_1006yundongfuhuanse3_b.webp"
    },
    {
      "id": "pink-and-white-track-jacket",
      "name": "Pink and White Track Jacket",
      "viName": "Áo Khoác Thể Thao Hồng Trắng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61148_P_top_1006yundongfuhuanse4_b.webp"
    },
    {
      "id": "classic-blue-basketball-shorts",
      "name": "Classic Blue Basketball Shorts",
      "viName": "Quần Bóng Rổ Lam Kinh Điển",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61149_P_bot_1103yundongkuduanchushi_b.webp"
    },
    {
      "id": "classic-green-basketball-shorts",
      "name": "Classic Green Basketball Shorts",
      "viName": "Quần Bóng Rổ Lục Kinh Điển",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61150_P_bot_1103yundongkuduanhuanse1_b.webp"
    },
    {
      "id": "trendy-pink-basketball-shorts",
      "name": "Trendy Pink Basketball Shorts",
      "viName": "Quần Bóng Rổ Hồng Sành Điệu",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61151_P_bot_1103yundongkuduanhuanse2_b.webp"
    },
    {
      "id": "trendy-yellow-basketball-shorts",
      "name": "Trendy Yellow Basketball Shorts",
      "viName": "Quần Bóng Rổ Vàng Sành Điệu",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61152_P_bot_1103yundongkuduanhuanse3_b.webp"
    },
    {
      "id": "classic-black-and-white-basketball-shorts",
      "name": "Classic Black and White Basketball Shorts",
      "viName": "Quần Bóng Rổ Đen Trắng Kinh Điển",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61153_P_bot_1103yundongkuduanhuanse4_b.webp"
    },
    {
      "id": "pink-sports-crop-top",
      "name": "Pink Sports Crop Top",
      "viName": "Crop Top Thể Thao Hồng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61154_P_top_1001yundongshangyijinshenhuanse4_b.webp"
    },
    {
      "id": "yellow-sports-crop-top",
      "name": "Yellow Sports Crop Top",
      "viName": "Áo Ngắn Thể Thao Vàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61155_P_top_1001yundongshangyijinshenhuanse1_b.webp"
    },
    {
      "id": "light-blue-sports-crop-top",
      "name": "Light Blue Sports Crop Top",
      "viName": "Crop Top Thể Thao Lam Nhạt",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61156_P_top_1001yundongshangyijinshenhuanse2_b.webp"
    },
    {
      "id": "blue-and-purple-sports-crop-top",
      "name": "Blue and Purple Sports Crop Top",
      "viName": "Crop Top Thể Thao Lam Tím",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61157_P_top_1001yundongshangyijinshenhuanse3_b.webp"
    },
    {
      "id": "vibrant-red-backpack",
      "name": "Vibrant Red Backpack",
      "viName": "Ba Lô Đỏ Bắt Mắt",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61159_P_backdec_1901yundongshuangjianbaohuanse1_b.webp"
    },
    {
      "id": "pastel-pink-backpack",
      "name": "Pastel Pink Backpack",
      "viName": "Ba Lô Hồng Nhẹ Nhàng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61160_P_backdec_1901yundongshuangjianbaohuanse2_b.webp"
    },
    {
      "id": "sunny-yellow-backpack",
      "name": "Sunny Yellow Backpack",
      "viName": "Ba Lô Vàng Năng Động",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61161_P_backdec_1901yundongshuangjianbaohuanse3_b.webp"
    },
    {
      "id": "sporty-blue-backpack",
      "name": "Sporty Blue Backpack",
      "viName": "Ba Lô Xanh Năng Động",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61162_P_backdec_1901yundongshuangjianbaohuanse4_b.webp"
    },
    {
      "id": "yellow-white-visor",
      "name": "Yellow & White Visor",
      "viName": "Mũ Che Nắng Vàng Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61164_P_hat_1501zheyangmaohuanse1_b.webp"
    },
    {
      "id": "blue-white-visor",
      "name": "Blue & White Visor",
      "viName": "Mũ Che Nắng Xanh Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61165_P_hat_1501zheyangmaohuanse2_b.webp"
    },
    {
      "id": "purple-white-visor",
      "name": "Purple & White Visor",
      "viName": "Mũ Che Nắng Tím Trắng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61166_P_hat_1501zheyangmaohuanse3_b.webp"
    },
    {
      "id": "dark-pink-visor",
      "name": "Dark Pink Visor",
      "viName": "Mũ Che Nắng Hồng Đậm",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61167_P_hat_1501zheyangmaohuanse4_b.webp"
    },
    {
      "id": "beige-cuffed-beanie",
      "name": "Beige Cuffed Beanie",
      "viName": "Mũ Len Gập Gấu Màu Be",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61168_P_hat_1501cuxianzhenzhimaochushi_b.webp"
    },
    {
      "id": "blue-cuffed-beanie",
      "name": "Blue Cuffed Beanie",
      "viName": "Mũ Len Gập Gấu Xanh Lam",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61169_P_hat_1501cuxianzhenzhimaohuanse1_b.webp"
    },
    {
      "id": "green-cuffed-beanie",
      "name": "Green Cuffed Beanie",
      "viName": "Mũ Len Gập Gấu Xanh Lục",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61170_P_hat_1501cuxianzhenzhimaohuanse2_b.webp"
    },
    {
      "id": "purple-cuffed-beanie",
      "name": "Purple Cuffed Beanie",
      "viName": "Mũ Len Gập Gấu Tím",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61171_P_hat_1501cuxianzhenzhimaohuanse3_b.webp"
    },
    {
      "id": "pink-cuffed-beanie",
      "name": "Pink Cuffed Beanie",
      "viName": "Mũ Len Gập Gấu Hồng",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61172_P_hat_1501cuxianzhenzhimaohuanse4_b.webp"
    },
    {
      "id": "elegant-gray-knit-top",
      "name": "Elegant Gray Knit Top",
      "viName": "Áo Dệt Kim Xám Thanh Lịch",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61174_P_top_1005zhenzhishangyihuanse1_b.webp"
    },
    {
      "id": "sky-blue-knit-top",
      "name": "Sky Blue Knit Top",
      "viName": "Áo Dệt Kim Xanh Da Trời",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61175_P_top_1005zhenzhishangyihuanse2_b.webp"
    },
    {
      "id": "iris-purple-knit-top",
      "name": "Iris Purple Knit Top",
      "viName": "Áo Dệt Kim Tím Diên Vĩ",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61176_P_top_1005zhenzhishangyihuanse3_b.webp"
    },
    {
      "id": "pastel-pink-knit-top",
      "name": "Pastel Pink Knit Top",
      "viName": "Áo Dệt Kim Hồng Nhẹ Nhàng",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61177_P_top_1005zhenzhishangyihuanse4_b.webp"
    },
    {
      "id": "vibrant-spring-flared-skirt",
      "name": "Vibrant Spring Flared Skirt",
      "viName": "Váy Xòe Ngày Xuân Năng Động",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61178_P_bot_1105zhongchangsanqunhuanse1_b.webp"
    },
    {
      "id": "airy-spring-flared-skirt",
      "name": "Airy Spring Flared Skirt",
      "viName": "Váy Xòe Ngày Xuân Nhẹ Nhàng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61179_P_bot_1105zhongchangsanqunhuanse2_b.webp"
    },
    {
      "id": "lively-spring-flared-skirt",
      "name": "Lively Spring Flared Skirt",
      "viName": "Váy Xòe Ngày Xuân Rộn Ràng",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61180_P_bot_1105zhongchangsanqunhuanse3_b.webp"
    },
    {
      "id": "breezy-spring-flared-skirt",
      "name": "Breezy Spring Flared Skirt",
      "viName": "Váy Xòe Ngày Xuân Tươi Mới",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61181_P_bot_1105zhongchangsanqunhuanse4_b.webp"
    },
    {
      "id": "reader-s-round-glasses",
      "name": "Reader's Round Glasses",
      "viName": "Kính Đọc Sách Gọng Tròn",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61347_P_eyedec_16yuankuangyanjinghuanse1_b.webp"
    },
    {
      "id": "thinker-s-round-glasses",
      "name": "Thinker's Round Glasses",
      "viName": "Kính Gọng Tròn Suy Tư",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61348_P_eyedec_16yuankuangyanjinghuanse2_b.webp"
    },
    {
      "id": "explorer-s-round-glasses",
      "name": "Explorer's Round Glasses",
      "viName": "Kính Gọng Tròn Thám Hiểm",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61349_P_eyedec_16yuankuangyanjinghuanse3_b.webp"
    },
    {
      "id": "round-lab-glasses",
      "name": "Round Lab Glasses",
      "viName": "Kính Gọng Tròn Thí Nghiệm",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61350_P_eyedec_16yuankuangyanjinghuanse4_b.webp"
    },
    {
      "id": "wide-awake-sleep-mask",
      "name": "Wide-Awake Sleep Mask",
      "viName": "Bịt Mắt Mất Ngủ",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61360_P_eyedec_16meiyoushuizhaoyanzhao_b.webp"
    },
    {
      "id": "stardash-backpack",
      "name": "StarDash Backpack",
      "viName": "Ba Lô Đơn Hàng Sao",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61361_P_backdec_19_b.webp"
    },
    {
      "id": "ginkgo-leaf-straw-hat",
      "name": "Ginkgo Leaf Straw Hat",
      "viName": "Mũ Rơm Lá Ngân Hạnh",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61362_P_hat_1501yinxingyecaomao_b.webp"
    },
    {
      "id": "foxtail-straw-hat",
      "name": "Foxtail Straw Hat",
      "viName": "Mũ Rơm Cỏ Đuôi Chó",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61363_P_hat_1501gouweibacaomao_b.webp"
    },
    {
      "id": "blue-feather-straw-hat",
      "name": "Blue Feather Straw Hat",
      "viName": "Mũ Rơm Lông Vũ Xanh",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61364_P_hat_1501lanyumaocaomao_b.webp"
    },
    {
      "id": "starry-night-straw-hat",
      "name": "Starry Night Straw Hat",
      "viName": "Mũ Rơm Đêm Đầy Sao",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61365_P_hat_1501xingyueyecaomao_b.webp"
    },
    {
      "id": "red-apple-straw-hat",
      "name": "Red Apple Straw Hat",
      "viName": "Mũ Rơm Quả Táo Đỏ",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61366_P_hat_1501hongpingguocaomao_b.webp"
    },
    {
      "id": "save-often-bucket-hat",
      "name": "Save Often Bucket Hat",
      "viName": "Mũ Tai Bèo \"Nhớ Giữ Lại\"",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61367_P_hat_1501jidebaocunyufumao_b.webp"
    },
    {
      "id": "shady-bucket-hat",
      "name": "Shady Bucket Hat",
      "viName": "Mũ Tai Bèo \"Bí Ẩn Một Chút\"",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61368_P_hat_1501shenmiyidianyufumao_b.webp"
    },
    {
      "id": "peel-good-bucket-hat",
      "name": "Peel Good Bucket Hat",
      "viName": "Mũ Tai Bèo \"Hết Lo Rồi\"",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61369_P_hat_1501buzaijiaolvyufumao_b.webp"
    },
    {
      "id": "peppy-puppy-hat",
      "name": "Peppy Puppy Hat",
      "viName": "Mũ Cún Con Tràn Đầy Sức Sống",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61370_P_hat_1501huolishizuoxiaogoumao_b.webp"
    },
    {
      "id": "spot-on-puppy-hat",
      "name": "Spot-On Puppy Hat",
      "viName": "Mũ Cún Con Nhiều Đốm",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61371_P_hat_1501dianziduoduoxiaogoumao_b.webp"
    },
    {
      "id": "carefree-puppy-hat",
      "name": "Carefree Puppy Hat",
      "viName": "Mũ Cún Con Vô Tư",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61372_P_hat_1501wuyouwulvxiaogoumao_b.webp"
    },
    {
      "id": "brainy-puppy-hat",
      "name": "Brainy Puppy Hat",
      "viName": "Mũ Cún Con Thông Minh",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61373_P_hat_1501conghuiguorenxiaogoumao_b.webp"
    },
    {
      "id": "valiant-puppy-hat",
      "name": "Valiant Puppy Hat",
      "viName": "Mũ Cún Con Dũng Cảm",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61374_P_hat_1501yonggankekaoxiaogoumao_b.webp"
    },
    {
      "id": "yummy-crab-hat",
      "name": "Yummy Crab Hat",
      "viName": "Mũ Cua Thơm Ngon",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61375_P_hat_1503meiweipangxiemao_b.webp"
    },
    {
      "id": "snappy-crab-hat",
      "name": "Snappy Crab Hat",
      "viName": "Mũ Cua Hoạt Bát",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61376_P_hat_1503huopopangxiemao_b.webp"
    },
    {
      "id": "earthy-crab-hat",
      "name": "Earthy Crab Hat",
      "viName": "Mũ Cua Tự Nhiên",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61377_P_hat_1503ziranpangxiemao_b.webp"
    },
    {
      "id": "cute-crab-hat",
      "name": "Cute Crab Hat",
      "viName": "Mũ Cua Đáng Yêu",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61378_P_hat_1503keaipangxiemao_b.webp"
    },
    {
      "id": "gloomy-crab-hat",
      "name": "Gloomy Crab Hat",
      "viName": "Mũ Cua U Sầu",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61379_P_hat_1503youyupangxiemao_b.webp"
    },
    {
      "id": "winter-banquet-headband",
      "name": "Winter Banquet Headband",
      "viName": "Phụ Kiện Tóc Dạ Tiệc Tuyết Mùa Đông",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61380_P_hat_1502dongrixueyanfashi_b.webp"
    },
    {
      "id": "winter-banquet-dress",
      "name": "Winter Banquet Dress",
      "viName": "Váy Dạ Tiệc Tuyết Mùa Đông",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61381_P_dress_903dongrixueyanqun_b.webp"
    },
    {
      "id": "winter-banquet-shoes",
      "name": "Winter Banquet Shoes",
      "viName": "Giày Dạ Tiệc Tuyết Mùa Đông",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61382_P_shoes_1204dongrixueyanxie_b.webp"
    },
    {
      "id": "cloudborne-crane-towel-turban",
      "name": "Cloudborne Crane Towel Turban",
      "viName": "Mũ Tắm Tiên Hạc Trong Mây",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61383_P_hat_1501yunzhongxianheyumao_b.webp"
    },
    {
      "id": "cloudborne-crane-feather-fan",
      "name": "Cloudborne Crane Feather Fan",
      "viName": "Quạt Lông Tiên Hạc Trong Mây",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "cloudborne-crane-bathrobe",
      "name": "Cloudborne Crane Bathrobe",
      "viName": "Áo Choàng Tắm Tiên Hạc Trong Mây",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61385_P_dress_903yunzhongxianheyupao_b.webp"
    },
    {
      "id": "lumenite-miner-s-hat",
      "name": "Lumenite Miner's Hat",
      "viName": "Mũ Thợ Mỏ Lumenite",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61387_P_hat_1501huijingkuangmao_b.webp"
    },
    {
      "id": "lumenite-gloves",
      "name": "Lumenite Gloves",
      "viName": "Găng Tay Lumenite",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61388_P_gloves_1402huijingshoutao_b.webp"
    },
    {
      "id": "frostwaltz-wand",
      "name": "Frostwaltz Wand",
      "viName": "Gậy Vũ Khúc Băng Giá",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61389_P_handheld_20dongrixueyanshouzhang_b.webp"
    },
    {
      "id": "rebel-crop",
      "name": "Rebel Crop",
      "viName": "Tóc Ngắn Cá Tính",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61390_P_hair_703bujiduanfa_b.webp"
    },
    {
      "id": "shaggy-bob",
      "name": "Shaggy Bob",
      "viName": "Tóc Ngắn Mềm Mại",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61391_P_hair_703rongrongduanfa_b.webp"
    },
    {
      "id": "short-curly-locs",
      "name": "Short Curly Locs",
      "viName": "Tóc Ngắn Xoăn Bồng",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61392_P_hair_701duanjuansuofa_b.webp"
    },
    {
      "id": "cloud-puff",
      "name": "Cloud Puff",
      "viName": "Tóc Ngắn Phồng",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61393_P_hair_701pengpengduanfa_b.webp"
    },
    {
      "id": "sleepy-eyes",
      "name": "Sleepy Eyes",
      "viName": "Mắt Ngái Ngủ",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61394_P_eyes_2shuibuxingtong_b.webp"
    },
    {
      "id": "sunlit-eyes",
      "name": "Sunlit Eyes",
      "viName": "Mắt Sáng Ấm Áp",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61395_P_eyes_2hexuliangtong_b.webp"
    },
    {
      "id": "dewy-eyes",
      "name": "Dewy Eyes",
      "viName": "Mắt Tròn Trong Trẻo",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61396_P_eyes_2qingxinyuantong_b.webp"
    },
    {
      "id": "sunny-square-eyes",
      "name": "Sunny Square Eyes",
      "viName": "Mắt Vuông Rạng Rỡ",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61397_P_eyes_2shuanglangfangtong_b.webp"
    },
    {
      "id": "2027-party-boppers",
      "name": "2027 Party Boppers",
      "viName": "Băng Đô Thời Gian 2027",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61411_P_hat_1502shiguangfagu2027_b.webp"
    },
    {
      "id": "sproutling-mascot-costume",
      "name": "Sproutling Mascot Costume",
      "viName": "Trang Phục Gấu Bông Mầm Sao Nhỏ",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61412_P_dress_901xiaoxingmiaowanoufu_b.webp"
    },
    {
      "id": "sproutling-mascot-shoes",
      "name": "Sproutling Mascot Shoes",
      "viName": "Giày Gấu Bông Mầm Sao Nhỏ",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61413_P_shoes_1204xiaoxingmiaowanouxie_b.webp"
    },
    {
      "id": "yakgenuity-hat",
      "name": "Yakgenuity Hat",
      "viName": "Mũ Tư Duy Độc Đáo",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61419_P_hat_1501yakexiangxiangmao_b.webp"
    },
    {
      "id": "starcrest-beret",
      "name": "Starcrest Beret",
      "viName": "Mũ Beret Huy Hiệu Sao",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61420_P_hat_1501xinghuibeileimao_b.webp"
    },
    {
      "id": "starlit-socks",
      "name": "Starlit Socks",
      "viName": "Vớ Ngắn Ánh Sao",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61421_P_sock_1302xingmangduanwa_b.webp"
    },
    {
      "id": "starlit-loafers",
      "name": "Starlit Loafers",
      "viName": "Giày Da Ánh Sao",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61422_P_shoes_1202xingmangpixie_b.webp"
    },
    {
      "id": "starcrest-gloves",
      "name": "Starcrest Gloves",
      "viName": "Găng Tay Huy Hiệu Sao",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61424_P_gloves_1401xinghuishoutao_b.webp"
    },
    {
      "id": "starlit-monocle",
      "name": "Starlit Monocle",
      "viName": "Kính Một Bên Ánh Sao",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61425_P_eyedec_16xingmangdanbianjing_b.webp"
    },
    {
      "id": "golden-star-face-paint",
      "name": "Golden Star Face Paint",
      "viName": "Vẽ Mặt Ngôi Sao Vàng",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61426_P_mianzhuang_23jinhuixingxingmianhui_makeup_b.webp"
    },
    {
      "id": "golden-star-earrings",
      "name": "Golden Star Earrings",
      "viName": "Khuyên Tai Ngôi Sao Vàng",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61427_P_eardec_21jinhuixingxingershi_b.webp"
    },
    {
      "id": "aqua-star-earrings",
      "name": "Aqua Star Earrings",
      "viName": "Khuyên Tai Ngôi Sao Lam",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61428_P_eardec_21shuilanxingxingershi_b.webp"
    },
    {
      "id": "aqua-star-face-paint",
      "name": "Aqua Star Face Paint",
      "viName": "Vẽ Mặt Ngôi Sao Lam",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61429_P_mianzhuang_23shuilanxingxingmianhui_makeup_b.webp"
    },
    {
      "id": "stardust-glasses",
      "name": "Stardust Glasses",
      "viName": "Kính Bụi Sao",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61430_P_eyedec_16xingchenyanjing_b.webp"
    },
    {
      "id": "star-paint",
      "name": "Star Paint",
      "viName": "Hoa Văn Sao Trời",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61431_P_gloves_1403xingwencaihui_b.webp"
    },
    {
      "id": "stardust-loafers",
      "name": "Stardust Loafers",
      "viName": "Giày Da Bụi Sao",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61433_P_shoes_1202xingchenpixie_b.webp"
    },
    {
      "id": "stardust-long-socks",
      "name": "Stardust Long Socks",
      "viName": "Vớ Dài Bụi Sao",
      "category": "socks",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61434_P_sock_1307xingchenchangwa_b.webp"
    },
    {
      "id": "starry-twin-bows",
      "name": "Starry Twin Bows",
      "viName": "Kẹp Tóc Nơ Bướm Trời Sao",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61435_P_hat_1502xingkonghudiejiefashi_b.webp"
    },
    {
      "id": "groovy-ray-hat",
      "name": "Groovy Ray Hat",
      "viName": "Mũ Cá Đuối Lắc Lư",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61436_P_hat_1501jingqingyaobaimao_b.webp"
    },
    {
      "id": "green-snail-bag",
      "name": "Green Snail Bag",
      "viName": "Túi Ốc Sên Xanh",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61437_P_backdec_1901qingqingxiaowobao_b.webp"
    },
    {
      "id": "unfallen-rain-stick-umbrella",
      "name": "Unfallen Rain Stick Umbrella",
      "viName": "Ô Cán Dài Cơn Mưa Hư Vô",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61470_P_handheld_20wuyouyuchangbingsan_b.webp"
    },
    {
      "id": "unfallen-rain-doll",
      "name": "Unfallen Rain Doll",
      "viName": "Búp Bê Cơn Mưa Hư Vô",
      "category": "accessory",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61471_P_backdec_1901wuyouyuwawa_b.webp"
    },
    {
      "id": "unfallen-rain-sailor-hat",
      "name": "Unfallen Rain Sailor Hat",
      "viName": "Mũ Thủy Thủ Cơn Mưa Hư Vô",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61472_P_hat_1501wuyouyushuishoumao_b.webp"
    },
    {
      "id": "unfallen-rain-short-hair",
      "name": "Unfallen Rain Short Hair",
      "viName": "Tóc Ngắn Cơn Mưa Hư Vô",
      "category": "hair",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61473_P_hair_703wuyouyuduanfa_b.webp"
    },
    {
      "id": "unfallen-rain-top",
      "name": "Unfallen Rain Top",
      "viName": "Áo Cơn Mưa Hư Vô",
      "category": "top",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61474_P_top_1006wuyouyushangyi_b.webp"
    },
    {
      "id": "unfallen-rain-bottoms",
      "name": "Unfallen Rain Bottoms",
      "viName": "Trang Phục Dưới Cơn Mưa Hư Vô",
      "category": "bottom",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61475_P_bot_1103wuyouyuxiazhuang_b.webp"
    },
    {
      "id": "unfallen-rain-ankle-boots",
      "name": "Unfallen Rain Ankle Boots",
      "viName": "Bốt Ngắn Cơn Mưa Hư Vô",
      "category": "shoes",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61476_P_shoes_1204wuyouyuduanxue_b.webp"
    },
    {
      "id": "unfallen-rain-eyes",
      "name": "Unfallen Rain Eyes",
      "viName": "Mắt Cơn Mưa Hư Vô",
      "category": "face",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61477_P_eyes_2wuyouyutong_b.webp"
    },
    {
      "id": "wishing-star-birthday-crown",
      "name": "Wishing Star Birthday Crown",
      "viName": "Vương Miện Sinh Nhật Sao Ước",
      "category": "hat",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61478_P_hat_1502xingyuanqingshengguan_b.webp"
    },
    {
      "id": "crimson-tasseled-master-bff-outfit",
      "name": "Crimson-Tasseled Master BFF Outfit",
      "viName": "Đồ BFF Tua Đỏ Kiếm Hiệp",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61569_P_dress_901hongsuixiafengzhiyoufu_b.webp"
    },
    {
      "id": "sophisticated-bff-outfit",
      "name": "Sophisticated BFF Outfit",
      "viName": "Đồ BFF Khí Chất Trưởng Thành",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61570_P_dress_903chengshuqizhizhiyoufu_b.webp"
    },
    {
      "id": "boundless-deliverance-bff-outfit",
      "name": "Boundless Deliverance BFF Outfit",
      "viName": "Đồ BFF Cứu Độ Chúng Sinh",
      "category": "dress",
      "sellPrice": 0,
      "img": "https://cdn.miracleparade.com/icons/61571_P_dress_901wuliangdurenzhiyoufu_b.webp"
    },
    {
      "id": "monstera-umbrella",
      "name": "Monstera Umbrella",
      "viName": "Ô Monstera",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "bestie-star-light",
      "name": "Bestie Star-Light",
      "viName": "Đèn Cầm Tay Trời Sao",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "blues-umbrella",
      "name": "Blues Umbrella",
      "viName": "Ô Điệu Blues",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "spring-polka-dot-umbrella",
      "name": "Spring Polka-Dot Umbrella",
      "viName": "Ô Chấm Bi Sắc Xuân",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "classic-yellow-umbrella",
      "name": "Classic Yellow Umbrella",
      "viName": "Ô Vàng Cổ Điển",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "pitter-patter-palm-fan",
      "name": "Pitter-Patter Palm Fan",
      "viName": "Quạt Bồ Phe Phẩy",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "meep-meep-megaphone",
      "name": "Meep-Meep Megaphone",
      "viName": "Loa Phát Ngôn",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "handy-newspaper",
      "name": "Handy Newspaper",
      "viName": "Đọc Báo",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "pilates-ring",
      "name": "Pilates Ring",
      "viName": "Vòng Pilates",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    },
    {
      "id": "classic-lantern",
      "name": "Classic Lantern",
      "viName": "Đèn Xách Tay Cổ Điển",
      "category": "other",
      "sellPrice": 0,
      "img": ""
    }
  ]
};
