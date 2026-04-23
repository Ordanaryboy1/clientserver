const db = require("../config/db");
const generateCode = require("../utils/generateCode");

exports.createLink = async (req, res) => {
  const { title, original_url, start_time, end_time } = req.body;
  const short_code = generateCode();

  await db.query(
    "INSERT INTO links (user_id,title,original_url,short_code,start_time,end_time) VALUES (?,?,?,?,?,?)",
    [req.user.id, title, original_url, short_code, start_time, end_time]
  );

  res.json({ msg: "Created", short_code });
};

exports.getLinks = async (req, res) => {
  const [links] = await db.query("SELECT * FROM links WHERE user_id=?", [req.user.id]);
  res.json(links);
};

exports.toggleLink = async (req, res) => {
  const { id } = req.params;

  await db.query("UPDATE links SET is_active = NOT is_active WHERE id=? AND user_id=?", [id, req.user.id]);

  res.json({ msg: "Updated" });
};

exports.deleteLink = async (req, res) => {
  const { id } = req.params;

  await db.query("DELETE FROM links WHERE id=? AND user_id=?", [id, req.user.id]);

  res.json({ msg: "Deleted" });
};

exports.redirectLink = async (req, res) => {
  const { code } = req.params;

  const [link] = await db.query("SELECT * FROM links WHERE short_code=?", [code]);
  if (!link.length) return res.status(404).send("Invalid");

  const l = link[0];

  if (!l.is_active) return res.send("Inactive");

  const now = new Date();
  if (l.start_time && now < l.start_time) return res.send("Not started");
  if (l.end_time && now > l.end_time) return res.send("Expired");

  res.redirect(l.original_url);
};