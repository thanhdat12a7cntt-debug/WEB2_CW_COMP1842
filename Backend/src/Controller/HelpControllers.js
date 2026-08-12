import Help from "../Model/HelpModel.js";

// Lấy tất cả dữ liệu
export async function getAllHelp(_, res) {
  try {
    const helps = await Help.find().sort({ createdAt: -1 });
    res.status(200).json(helps);
  } catch (error) {
    res.status(500).json({ message: "Error fetching help information" });
  }
}

// Lấy dữ liệu theo ID
export async function getAllHelpById(req, res) {
  try {
    const { id } = req.params;

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({ message: "Invalid ID format!" });
    }

    const help = await Help.findById(id);

    if (!help) {
      return res.status(404).json({ message: "Help information not found" });
    }

    res.status(200).json(help);
  } catch (error) {
    console.error("Lỗi Server:", error);
    res.status(500).json({ message: "System Error", detail: error.message });
  }
}

// Tạo mới
export async function createHelp(req, res) {
  try {
    const { Key, Value, Category } = req.body;

    if (!Key || !Value || !Category) {
      return res.status(400).json({ message: "Please fill in all fields" });
    }

    const newHelp = new Help({ Key, Value, Category });
    await newHelp.save();
    res.status(201).json(newHelp);
  } catch (error) {
    res.status(500).json({ message: "Error creating help information" });
  }
}

// Cập nhật
export async function updateHelp(req, res) {
  try {
    const helpId = req.params.id;
    const { Key, Value, Category } = req.body;

    const updatedHelp = await Help.findByIdAndUpdate(
      helpId,
      { Key, Value, Category },
      { new: true, runValidators: true }
    );

    if (!updatedHelp) {
      return res.status(404).json({ message: "Help information not found" });
    }

    res.status(200).json(updatedHelp);
  } catch (error) {
    res.status(500).json({ message: "Error updating help information" });
  }
}

// Xóa
export async function deleteHelp(req, res) {
  try {
    const helpId = req.params.id;
    const deletedHelp = await Help.findByIdAndDelete(helpId);

    if (!deletedHelp) {
      return res.status(404).json({ message: "Help information not found" });
    }

    res.status(200).json({
      message: `Help information with id ${helpId} deleted successfully`,
    });
  } catch (error) {
    res.status(500).json({ message: "Error deleting help information" });
  }
}