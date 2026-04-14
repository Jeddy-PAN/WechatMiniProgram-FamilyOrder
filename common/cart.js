const CART_STORAGE_KEY = 'cart'

function restoreCart() {
	const cart = uni.getStorageSync(CART_STORAGE_KEY)
	return Array.isArray(cart) ? cart : []
}

function syncCart(cart = []) {
	const nextCart = Array.isArray(cart) ? cart : []
	uni.setStorageSync(CART_STORAGE_KEY, nextCart)
	return nextCart
}

function buildCartItem(product = {}) {
	return {
		id: product.id,
		cate_id: product.category_id,
		name: product.name,
		price: product.price,
		number: product.number || 1,
		image: product.images[0].url,
		is_single: product.is_single,
		materials_text: product.materials_text || ''
	}
}

function findCartItemIndex(cart = [], product = {}) {
	if (!Array.isArray(cart) || !product || !product.id) {
		return -1
	}

	return cart.findIndex(item => {
		if (!product.is_single) {
			return item.id === product.id && item.materials_text === product.materials_text
		}
		return item.id === product.id
	})
}

function addToCart(cart = [], product = {}) {
	const nextCart = Array.isArray(cart)
		? cart.map(item => ({ ...item }))
		: []
	const index = findCartItemIndex(nextCart, product)

	if (index > -1) {
		nextCart[index].number += product.number || 1
		return nextCart
	}

	nextCart.push(buildCartItem(product))
	return nextCart
}

function minusFromCart(cart = [], product = {}) {
	const nextCart = Array.isArray(cart)
		? cart.map(item => ({ ...item }))
		: []
	const index = findCartItemIndex(nextCart, product)

	if (index < 0) {
		return nextCart
	}

	nextCart[index].number -= 1
	if (nextCart[index].number <= 0) {
		nextCart.splice(index, 1)
	}

	return nextCart
}

function clearCart() {
	return []
}

export {
	CART_STORAGE_KEY,
	restoreCart,
	syncCart,
	addToCart,
	minusFromCart,
	clearCart
}
