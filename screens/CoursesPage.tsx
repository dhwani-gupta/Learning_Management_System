import Button from "@/components/Button";
import CourseCard from "@/components/CourseCard";
import { COLORS } from "@/constants/Colors";
import { fetchCourses } from "@/src/api/courses";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const coursePerPage = 10;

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

  const startIndexCourse = (currentPage - 1) * coursePerPage;
  console.log(startIndexCourse);
  const endIndexCourse = startIndexCourse + coursePerPage;
  console.log(endIndexCourse);

  const paginatedCourses = courses.slice(startIndexCourse, endIndexCourse);

  const totalCount = courses.length;
  // console.log(totalCount);
  const numberOfPages = totalCount / coursePerPage;
  // console.log(numberOfPages);

  const isPrevDisabled = currentPage === 1;
  const isNextDisabled = currentPage === numberOfPages;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Courses</Text>

      <FlatList
        data={paginatedCourses}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <CourseCard course={item} />}
        style={styles.flatList}
        ListFooterComponent={
          <View style={styles.paginationContainer}>
            <Button
              onPress={() => {
                if (currentPage > 1) {
                  setCurrentPage(currentPage - 1);
                }
              }}
              label="Prev"
              style={[
                styles.paginationButton,
                isPrevDisabled
                  ? { backgroundColor: COLORS.cardImagePlaceholder }
                  : { backgroundColor: COLORS.paginationActive },
              ]}
              textStyle={[
                styles.pageIndicator,
                isPrevDisabled
                  ? { color: COLORS.paginationActive }
                  : { color: COLORS.cardImagePlaceholder },
              ]}
              disabled={isPrevDisabled}
            />
            <Text style={styles.pageIndicator}>
              {currentPage} / {numberOfPages}
            </Text>
            <Button
              onPress={() => {
                if (currentPage < numberOfPages) {
                  setCurrentPage(currentPage + 1);
                }
              }}
              label="Next"
              style={[
                styles.paginationButton,
                isNextDisabled
                  ? { backgroundColor: COLORS.cardImagePlaceholder }
                  : { backgroundColor: COLORS.paginationActive },
              ]}
              textStyle={[
                styles.pageIndicator,
                isNextDisabled
                  ? { color: COLORS.paginationActive }
                  : { color: COLORS.cardImagePlaceholder },
              ]}
              disabled={isNextDisabled}
            />
          </View>
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  flatList: {
    width: "100%",
  },
  paginationContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 30,
    marginTop: 20,
    gap: 10,
  },
  paginationButton: {
    width: 70,
    height: 30,
    borderRadius: 10,
    paddingHorizontal: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  pageIndicator: {
    fontWeight: "500",
  },
});

export default CoursesPage;
