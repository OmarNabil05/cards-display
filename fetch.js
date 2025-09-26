let parent = document.getElementById('parent')
// console.log(parent.innerHTML);


fetch('https://fakestoreapi.com/products')
    .then(response => response.json())
    .then(data => {


        data.forEach(element => {
            parent.innerHTML += `<div class="bg-gray-100 rounded-md overflow-hidden hover:scale-90 transition-all duration-300 ">
                <div class="bg-gray-50 aspect-[23/16]">
                    <img src="${element.image}" alt=""
                        class="w-full h-full object-cover object-top" />
                </div>
                <div class="p-4">
                    <h3 class="text-lg font-semibold text-slate-900 mb-3 title">${element.title}</h3>
                    <h3 class="text-sm font-semibold text-slate-900 mb-3 category">${element.category}</h3>
                    <p class="text-slate-600 text-[15px] leading-relaxed line-clamp-3 desc">${element.description}</p>

                </div>
                <div class="price p-4">
                    <p class="text-slate-600 text-[15px] leading-relaxed line-clamp-3 font-bold">price: $${element.price}</p>
                </div>
                <div class="rate p-4 flex gap-20">
                    <p class="text-slate-600 text-[15px] leading-relaxed line-clamp-3 font-bold">rate: ${element.rating.rate}</p>
                    <p class="text-slate-600 text-[15px] leading-relaxed line-clamp-3 font-bold">count: ${element.rating.count}</p>
                </div>
`
        });
    })
    .catch(error => alert('error', error))



