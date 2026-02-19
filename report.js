function printReport(pages) {
    console.log("=========")
    console.log("Report")
    console.log("=========")
    const storedPages = Object.entries(pages)
    for (const sortedPage of storedPages) {
        const url = sortedPage[0]
        const hits = sortedPage[1]
        console.log(`Found ${hits} links to page: ${url}`)
    }
    console.log("=========")
    console.log("END Report")
    console.log("=========")
}

function sortPages(pages) {
    const pagesArr = Object.entries(pages)
    pagesArr.sort((a, b) => {
        aHits = a[1]
        bHits = b[1]
        return b[1] - a[1]
    })
    return pagesArr
}

module.exports={
    sortPages
}