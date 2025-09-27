import { Router } from "express";

const router = Router();

// Add your worker routes here
router.get("/signin", (req, res) => {
    res.json({ message: "Worker signin" });
});

export default router;