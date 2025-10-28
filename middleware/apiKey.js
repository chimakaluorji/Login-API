export default function apiKey(req, res, next) {
  const provided = req.header('x-api-key') || req.query.key
  if (!provided || provided !== process.env.API_KEY) return res.status(401).json({ message: 'Unauthorized' })
  next()
}
