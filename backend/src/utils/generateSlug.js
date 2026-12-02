const slugify = require('slugify')


const generateSlugify = ({title, category})=>{
    console.log("category from slug", category.name)
    return slugify(`${title} ${category.name}`, {
        strict: true,
        trim: true,
        lower: true
    })
}

module.exports = generateSlugify