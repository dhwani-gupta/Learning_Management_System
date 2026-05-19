import CourseCard from "@/components/CourseCard";
import { useEffect, useState } from "react";
import { Text, View, ScrollView, FlatList} from "react-native";
import { fetchCourses } from "@/src/api/courses";

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const getCourses = async () => {
      try {
        const data = await fetchCourses();
        setCourses(data.data.data);
        // console.log(data.data.data)
      } catch (error) {
        console.log("Error fetching courses", error);
      }
    };
    getCourses();
  }, []);

  const totalCount = courses.length;
  console.log(totalCount);
  const numberOfPages = totalCount / 10;
  console.log(numberOfPages);
  return (
    <View
    >
      <Text>Courses</Text>
      {/* <ScrollView
        style={{ width: "100%", height: "100%", flex: 1 }}
        contentContainerStyle={{ alignItems: "center" }}
      >
        {courses.map((course, index) => (
          <CourseCard key={index} course={course} />
        ))}
      </ScrollView> */}

      <FlatList
        data={courses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <CourseCard course={item} />}
        
      />
    </View>
  );
};

export default CoursesPage;
