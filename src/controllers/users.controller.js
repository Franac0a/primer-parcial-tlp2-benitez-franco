export const getAllUsers = async (_req, res) => {
  try {
    const users = await UserModel.find(
      {},
      { _id: 0, deletedAt: 0, password: 0, __v: 0, createdAt: 0, updatedAt: 0 }
    );

    if (!users) {
      return res.status(404).json({
        ok: false,
        msg: "users not found",
      });
    }

    return res.status(302).json(
      {
        ok: true,
        data: users,
      },
      console.log(users)
    );
    // TODO: devolver usuarios con profile y sus assets con sus categories (populate) (solo admin)
    return res.status(200).json({ data: users });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};

export const deleteUser = async (req, res) => {
  try {
    // TODO: eliminación lógica (deletedAt) (solo admin)
    return res.status(204).json({ msg: "Usuario eliminado correctamente" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Error interno del servidor" });
  }
};
