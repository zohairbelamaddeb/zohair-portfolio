// Petites fonctions de maths 3D utilisées par la sphère.
// Une matrice 3×3 est stockée à plat (9 nombres, ligne par ligne).

export const IDENTITY = [1, 0, 0, 0, 1, 0, 0, 0, 1]

export function multiply(a, b) {
  const result = new Array(9)
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      result[row * 3 + col] =
        a[row * 3] * b[col] + a[row * 3 + 1] * b[3 + col] + a[row * 3 + 2] * b[6 + col]
    }
  }
  return result
}

// Rotation autour de l'axe vertical (tourner vers la gauche / la droite)
export function rotationY(angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return [c, 0, s, 0, 1, 0, -s, 0, c]
}

// Rotation autour de l'axe horizontal (basculer vers le haut / le bas)
export function rotationX(angle) {
  const c = Math.cos(angle)
  const s = Math.sin(angle)
  return [1, 0, 0, 0, c, -s, 0, s, c]
}

export function transform(matrix, [x, y, z]) {
  return [
    matrix[0] * x + matrix[1] * y + matrix[2] * z,
    matrix[3] * x + matrix[4] * y + matrix[5] * z,
    matrix[6] * x + matrix[7] * y + matrix[8] * z,
  ]
}

// Répartit `count` points de façon régulière sur une sphère de rayon 1 (spirale de Fibonacci).
export function fibonacciSphere(count) {
  const goldenAngle = 2.399963
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count
    const ringRadius = Math.sqrt(1 - y * y)
    const angle = i * goldenAngle
    return [Math.cos(angle) * ringRadius, y, Math.sin(angle) * ringRadius]
  })
}
