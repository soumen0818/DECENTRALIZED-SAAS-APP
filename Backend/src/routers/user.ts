import { Router } from "express";

const router = Router();

// Add your user routes here
router.get("/signin", (req, res) => {
    res.json({ message: "User signin" });
});

export default router;