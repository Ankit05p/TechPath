const Tag = require("../model/Tag");

exports.createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        if (!name) {
            return res.status(400).json({
                success: false,
                message: "All field are requierd",
            });
        }
        const TagDetails = await Tag.create({
            name: name,
            description: description,
        });
        return res.status(200).json({
            success: true,
            message: "Tags created Successfully",
        });
    }
    catch (error) {
        return res.status(500).json({
            success: true,
            message: error.message,
        });
    }
}
// for finding details of All Tags

exports.showAllCategories  = async (req,res) => {
    try
    {
        // all tags inside this tag
        const allCategory = await Tag.find({});
        res.status(200).json({
            success:true,
            data:allCategory,
        });
    }
    catch (error) {
		return res.status(500).json({
			success: false,
			message: error.message,
		});
	}
};

exports.categoryPageDetails = async (req, res) => {
    try {
      const { categoryId } = req.body
      // console.log("PRINTING CATEGORY ID: ", categoryId);
      // Get courses for the specified category
      const selectedCategory = await Tag.findById(categoryId)
        .populate({
          path: "courses",
          match: { status: "Published" },
          populate: "ratingAndReviews",
        })
        .exec()

      //  const selectedCategory = await Tag.findById(categoryId)
      //   .populate({
      //     path: "courses",
      //     match: { status: "Draft" },
      //     populate: "ratingAndReviews",
      //   })
      //   .exec()  
  
      // console.log("SELECTED COURSE", selectedCategory)
      // Handle the case when the category is not found
      if (!selectedCategory) {
        console.log("Category not found.")
        return res
          .status(404)
          .json({ success: false, message: "Category not found" })
      }
      // Handle the case when there are no courses
      if (selectedCategory.courses.length === 0) {
        console.log("No courses found for the selected category.")
        return res.status(404).json({
          success: false,
          message: "No courses found for the selected category.",
        })
      }
      console.log("selected find");
  
      // Get courses for other categories
      const categoriesExceptSelected = await Tag.find({
        _id: { $ne: categoryId },
      })

      // let differentCategory = await Tag.findOne(
      //   categoriesExceptSelected[getRandomInt(categoriesExceptSelected.length)]
      //     ._id
      // )
      //   .populate({
      //     path: "courses",
      //     match: { status: "Published" },
      //   })
      //   .exec()
        //console.log("Different COURSE", differentCategory)
      // Get top-selling courses across all categories
      const allCategories = await Tag.find()
        .populate({
          path: "courses",
          match: { status: "Published" },
          populate: {
            path: "instructor",
        },
        })
        .exec()
      const allCourses = allCategories.flatMap((category) => category.courses)
      const mostSellingCourses = allCourses
        .sort((a, b) => b.sold - a.sold)
        .slice(0, 10)
       // console.log("mostSellingCourses COURSE", mostSellingCourses)
      res.status(200).json({
        success: true,
        data: {
          selectedCategory,
          // differentCategory,
          mostSellingCourses,
        },
      })
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: "Internal server error",
        error: error.message,
      })
    }
  }