public class Fibonacci {

    public static void printFibonacci(int limit) {
        int first = 0;
        int second = 1;

        while (first <= limit) {
            System.out.print(first + " ");

            int next = first + second;
            first = second;
            second = next;
        }
    }
    public static void main(String[] args) {

        printFibonacci(100);

    }
}
