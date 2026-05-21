from fastapi import APIRouter

router = APIRouter()

store_items = [
    {
        "id": 1,
        "name": "Shadow Blade",
        "description": "Legendary assassin weapon.",
        "price": 2000,
        "image": "/static/images/sword.png"
    },
    {
        "id": 2,
        "name": "Dragon Armor",
        "description": "Heavy defense equipment.",
        "price": 1800,
        "image": "/static/images/armor.png"
    },
    {
        "id": 3,
        "name": "Magic Crystal",
        "description": "Boost your mana regeneration.",
        "price": 900,
        "image": "/static/images/crystal.png"
    },
    {
        "id": 4,
        "name": "Mystic Chest",
        "description": "Random rare rewards.",
        "price": 1500,
        "image": "/static/images/chest.png"
    },

    {
        "id": 5,
        "name": "Fire Bow",
        "description": "Burn enemies from distance.",
        "price": 1700,
        "image": "/static/images/bow.png"
    },
    {
        "id": 6,
        "name": "Ice Staff",
        "description": "Freeze your enemies instantly.",
        "price": 1600,
        "image": "/static/images/staff.png"
    },
    {
        "id": 7,
        "name": "Golden Shield",
        "description": "Ultimate defense power.",
        "price": 2100,
        "image": "/static/images/shield.png"
    }
]

@router.get("/items")
def get_store_items():
    print("Enviando items de la tienda")
    return store_items