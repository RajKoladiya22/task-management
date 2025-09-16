"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const httpResponse_1 = require("../../core/utils/httpResponse");
const router = (0, express_1.Router)();
router.use("/", (req, res) => {
    (0, httpResponse_1.sendSuccessResponse)(res, 200, "Chek successfully");
});
exports.default = router;
//# sourceMappingURL=index.js.map