import { student } from "./index";

export default function handler(req, res) {
  const { id } = req.query;

  try {
    if (req.method === "PUT") {
      const index = student.findIndex((ll) => ll.id == id)
      if (index === -1) {
        return res.status(404).json({ error: "Data not found bro" })
      }

      const updated = req.body
      student[index] = { ...student[index], ...updated }
      return res.status(200).json({ message: "Update Success", updated: student[index] })
    }

    else if (req.method === "DELETE") {
      const index = student.findIndex((lll) => lll.id == id)
      if (index === -1) {
        return res.status(404).json({ error: "Data not found bro" })
      }

      const deleted = student[index];
      student.splice(index, 1);
      return res.status(200).json({ message: "Success delete", deleted })
    }

    return res.status(405).json({ error: "Method not allowed" })
  } catch (error) {
    return res.status(500).json({ error: "Internal server error" })
  }
}
