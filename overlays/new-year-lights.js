;(() => {
	'use strict'
	if (!window.OVERLAY_CONFIG.effects.includes('new-year-lights')) return

	const config = window.OVERLAY_CONFIG['new-year-lights']
	const colors = config.colors.length ? config.colors : ['#ffdb91']
	const letters = Array.from((config.bannerText ?? 'Happy New Year').trim().toUpperCase().replace(/\s+/g, ' '))
	const letterWidths = letters.map(letter => letter === ' ' ? 0.48 : 1)
	const bannerUnits = letterWidths.reduce((total, width) => total + width, 0) + 1.4
	const overlay = document.createElement('div')
	overlay.id = 'new-year-lights'
	overlay.setAttribute('aria-hidden', 'true')
	overlay.classList.toggle('is-steady', !config.twinkle)
	overlay.style.setProperty('--wire-color', config.wireColor || '#967447')
	document.body.appendChild(overlay)

	// The lamps and letter cords follow the same quadratic curve as the cable.
	function hang(parent, className, x, y) {
		const node = document.createElement('span')
		node.className = className
		node.style.left = `${x}px`
		node.style.top = `${y}px`
		parent.appendChild(node)
		return node
	}

	function cable(edge, start, length, sag) {
		const wire = hang(edge, 'new-year-wire', start, 0)
		const middle = length / 2
		const depth = sag * 2
		wire.style.width = `${length}px`
		wire.style.height = `${sag + 2}px`
		wire.style.clipPath = `path('M 0 0 Q ${middle} ${depth} ${length} 0 V 1.5 Q ${middle} ${depth + 1.5} 0 1.5 Z')`
		return x => 4 * sag * (x / length) * (1 - x / length)
	}

	function resize() {
		const width = window.innerWidth
		const height = window.innerHeight
		const shortSide = Math.min(width, height)
		const inset = Math.min(Math.max(4, config.inset), shortSide / 4)
		const horizontal = width - 2 * inset
		const vertical = height - 2 * inset
		const bulbSize = Math.min(Math.max(6, config.bulbSize), shortSide / 12)
		const spacing = Math.max(24, config.spacing, bulbSize * 3)
		let bulbIndex = 0
		const edges = [
			[inset, inset, horizontal, 0],
			[width - inset, inset, vertical, 90],
			[width - inset, height - inset, horizontal, 180],
			[inset, height - inset, vertical, 270]
		]
		overlay.replaceChildren()
		if (shortSide <= 0) return

		function addBulbs(edge, start, length, sag) {
			const yAt = cable(edge, start, length, sag)
			const count = Math.max(1, Math.round(length / spacing))
			for (let i = 0; i < count; i++, bulbIndex++) {
				const x = length * (i + 0.5) / count
				const socket = hang(edge, 'new-year-socket', start + x, yAt(x))
				socket.style.color = colors[bulbIndex % colors.length]
				const lamp = document.createElement('span')
				lamp.className = 'new-year-lamp'
				lamp.style.animationDelay = `-${(bulbIndex * 0.71) % 5}s`
				socket.appendChild(lamp)
			}
		}

		for (const [x, y, length, angle] of config.sides === 'top' ? edges.slice(0, 1) : edges) {
			const edge = document.createElement('div')
			edge.className = 'new-year-edge'
			edge.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg)`
			edge.style.setProperty('--bulb-size', `${bulbSize}px`)
			overlay.appendChild(edge)

			if (angle !== 0 || !letters.length) {
				addBulbs(edge, 0, length, Math.min(angle === 0 ? 22 : 9, shortSide * 0.06))
				continue
			}

			const letterSize = Math.min(Math.max(12, config.letterSize ?? 48), length * 0.74 / bannerUnits, height / 5)
			const bannerWidth = bannerUnits * letterSize
			const wing = (length - bannerWidth) / 2
			const wingSag = Math.min(27, wing * 0.13, shortSide * 0.06)
			addBulbs(edge, 0, wing, wingSag)
			addBulbs(edge, wing + bannerWidth, wing, wingSag)
			const yAt = cable(edge, wing, bannerWidth, letterSize * 0.25)

			edge.style.setProperty('--letter-size', `${letterSize}px`)
			let nextX = 0.7 * letterSize
			letters.forEach((letter, index) => {
				const cell = letterWidths[index] * letterSize
				const center = nextX + cell / 2
				nextX += cell
				if (letter === ' ') return
				const pendant = hang(edge, 'new-year-letter', wing + center, yAt(center))
				const face = document.createElement('span')
				face.textContent = letter
				pendant.appendChild(face)
			})
		}
	}

	window.addEventListener('resize', resize)
	resize()
})()
