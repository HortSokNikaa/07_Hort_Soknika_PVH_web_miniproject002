export async function getTopSellingProducts(limit = 10, token =""){
    const url = `https://homework-api.noevchanmakara.site/api/v1/products/top-selling?limit=${limit}`;
    const response = await fetch(url, {
    method: "GET",
    headers: {
      Accept: "application/json",
     Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Error: ${response.status} - ${response.statusText}`);
  }
  return response.json();
}

export async function getAllProducts(token, sort = "name_asc") {
  const url = `https://homework-api.noevchanmakara.site/api/v1/products`;
  
  if (!token) {
    console.error("getAllProducts: No token provided");
    return [];
  }

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      cache: 'no-store' 
    });

    if (!response.ok) {
      console.error(`Product API Error: ${response.status}`);
      return [];
    }

    const data = await response.json();
    let products = data.payload || data;

    if (Array.isArray(products)) {
      products.sort((a, b) => {
        if (sort === "name_asc") {
          return a.name.localeCompare(b.name);
        } else if (sort === "name_desc") {
          return b.name.localeCompare(a.name);
        }
        return 0;
      });
    }

    return products;

  } catch (error) {
    console.error("Fetch Execution Error:", error.message);
    return [];
  }
}

export async function getProductById(id, token) {
  const url = `https://homework-api.noevchanmakara.site/api/v1/products/${id}`;
  if (!token) {
    console.error("getProductById: No token provided");
    return null;
  }
  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Product API Error: ${response.status}`);
      return null;
    }
    const data = await response.json();
    return data.payload || data;
  } catch (error) {
    console.error("Fetch Execution Error:", error.message);
    return null;
  }
}

export const applyProductFilters = (products, { searchQuery, maxPrice }) => {
  if (!products) return [];

  return products.filter((product) => {
 
    const matchesPrice = product.price > 3 && product.price <= maxPrice;
  
    const matchesSearch = product.name
      .toLowerCase()
      .startsWith(searchQuery.toLowerCase());

    return matchesPrice && matchesSearch;
  });
};

export async function getCategories(token) {
  const url = `https://homework-api.noevchanmakara.site/api/v1/categories`;
  if (!token) {
    console.error("getCategories: No token provided");
    return [];
  }

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(`Category API Error: ${response.status}`);
      return [];
    }

    const data = await response.json();
    return data.payload || data;
  } catch (error) {
    console.error("Fetch Execution Error:", error.message);
    return [];
  }
}


