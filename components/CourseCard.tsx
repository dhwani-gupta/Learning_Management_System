import { StarIcon } from "phosphor-react-native";
import { Text, View } from "react-native";
import { COLORS } from "../constants/Colors";

type Course = {
  course: {
    id: number;
    title: string;
    description: string;
    price: number;
    rating: number;
  };
};

const CourseCard = ({ course }: Course) => {
  return (
    <View
      style={{
        width: "90%",
        marginTop: 12,
        borderColor: COLORS.cardBorder,
        borderWidth: 2,
        borderRadius: 20,
        padding: 12,
        marginLeft: 19,
        backgroundColor: COLORS.cardBackground,
      }}
    >
      {/* Image Section */}
      <View
        style={{
          width: "100%",
          height: 120,
          borderRadius: 15,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: COLORS.cardImagePlaceholder,
        }}
      >
        <Text>Image</Text>
      </View>

      {/* Content Section */}
      <View style={{ marginTop: 10, gap: 5 }}>
        <Text style={{ fontWeight: "600" }}>{course.title}</Text>

        <Text numberOfLines={1} ellipsizeMode="tail">
          {course.description}
        </Text>

        <Text>By Dhwani</Text>

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <StarIcon size={18} weight="fill" />
            <Text style={{ marginLeft: 5 }}>{course.rating}</Text>
          </View>

          <Text>Rs. {course.price}/-</Text>
        </View>
      </View>
    </View>
  );
};

export default CourseCard;
