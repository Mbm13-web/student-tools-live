import FinalGrade from "./FinalGrade";
import WeightedGrade from "./WeightedGrade";
import GpaCalculator from "./GpaCalculator";
import GradePercentage from "./GradePercentage";
import ExamScore from "./ExamScore";
import CurrentGrade from "./CurrentGrade";
import Attendance from "./Attendance";
import RequiredAssignment from "./RequiredAssignment";
import Percentage from "./Percentage";
import CumulativeGpa from "./CumulativeGpa";
import GradePointConverter from "./GradePointConverter";
import StudyTime from "./StudyTime";
import StudyTimer from "./StudyTimer";
import StudyPlanner from "./StudyPlanner";
import ExamCountdown from "./ExamCountdown";

export const TOOL_COMPONENTS = {
  "final-grade-calculator": FinalGrade,
  "weighted-grade-calculator": WeightedGrade,
  "gpa-calculator": (props) => <GpaCalculator {...props} variant="gpa" />,
  "semester-gpa-calculator": (props) => <GpaCalculator {...props} variant="semester" />,
  "grade-percentage-calculator": GradePercentage,
  "exam-score-calculator": ExamScore,
  "current-grade-calculator": CurrentGrade,
  "attendance-calculator": Attendance,
  "required-assignment-score-calculator": RequiredAssignment,
  "percentage-calculator": Percentage,
  "cumulative-gpa-calculator": CumulativeGpa,
  "grade-point-converter": GradePointConverter,
  "study-time-calculator": StudyTime,
  "study-timer": StudyTimer,
  "study-planner": StudyPlanner,
  "exam-countdown": ExamCountdown,
};