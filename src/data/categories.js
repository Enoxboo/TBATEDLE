export const CATEGORIES = {
    gender: {
        label: "Gender",
        values: ["Man", "Female"]
    },
    elements: {
        label: "Magic",
        values: ["Unknown", "None", "Emitter", "Fire", "Water", "Earth", "Wind", "Lightening", "Ice", "Sound", "Gravity", "Magma", "Iron", "Fog", "Plant", "Acid"],
        multiple: true
    },
    race: {
        label: "Race",
        values: ["Humain", "Elfe", "Nain", "Asura"],
        multiple: true
    },
    affiliations: {
        label: "Affiliations",
        values: [
            "Dicathen", "Alacrya", "Asura",
            "Leywin Family", "Twin Horns Party", "Helstea Family",
            "Eralith Family", "Glayder Family", "Greysunders Family",
            "Xyrus Adventurer's Guild", "Other Adventurers",
            "Xyrus Academy Staff", "Disciplinary Committee", "Other Xyrus Academy Students",
            "Flamesworth Family", "Lances", "Earthborn Family",
            "Other Elves", "Other Dwarves",
            "Tessia's Team", "Other Dicathian Soldiers",
            "Scythes", "Retainers", "Other Alacryans",
            "Indrath Clan", "Thyestes Clan"
        ],
        multiple: true
    },
    mana_core: {
        label: "Mana Core",
        values: ["None", "Black", "Red", "Orange", "Yellow", "Silver", "White"],
        ordered: true
    },
    first_chapter: {
        label: "Chapter",
        type: "number"
    }
};